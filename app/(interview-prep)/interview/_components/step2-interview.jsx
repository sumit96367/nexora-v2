"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { FaMicrophone, FaMicrophoneSlash } from "react-icons/fa";
import { BsArrowRight, BsBroadcast, BsCpu } from "react-icons/bs";
import axios from "axios";
import Timer from "./timer";

const maleVideo = "/male-ai.mp4";
const femaleVideo = "/female-ai.mp4";

function Step2Interview({ interviewData, onFinish }) {
  const { interviewId, questions, userName } = interviewData;

  const [isIntroPhase, setIsIntroPhase] = useState(true);
  const [isMicOn, setIsMicOn] = useState(true);
  const recognitionRef = useRef(null);
  const [isAIPlaying, setIsAIPlaying] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answer, setAnswer] = useState("");
  const [feedback, setFeedback] = useState("");
  const [timeLeft, setTimeLeft] = useState(questions[0]?.timeLimit || 60);
  const [selectedVoice, setSelectedVoice] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [voiceGender, setVoiceGender] = useState("female");
  const [subtitle, setSubtitle] = useState("");

  const videoRef = useRef(null);
  const currentQuestion = questions[currentIndex];

  useEffect(() => {
    const loadVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      if (!voices.length) return;

      const femaleVoice = voices.find((v) =>
        v.name.toLowerCase().includes("female")
      );
      if (femaleVoice) {
        setSelectedVoice(femaleVoice);
        setVoiceGender("female");
        return;
      }

      const maleVoice = voices.find((v) =>
        v.name.toLowerCase().includes("male")
      );
      if (maleVoice) {
        setSelectedVoice(maleVoice);
        setVoiceGender("male");
        return;
      }

      setSelectedVoice(voices[0]);
      setVoiceGender("female");
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;
  }, []);

  const videoSource = voiceGender === "male" ? maleVideo : femaleVideo;

  const speakText = (text) =>
    new Promise((resolve) => {
      if (!window.speechSynthesis || !selectedVoice) {
        resolve();
        return;
      }

      window.speechSynthesis.cancel();
      const humanText = text
        .replace(/,/g, ", ... ")
        .replace(/\./g, ". ... ");

      const utterance = new SpeechSynthesisUtterance(humanText);
      utterance.voice = selectedVoice;
      utterance.rate = 0.92;
      utterance.pitch = 1.05;
      utterance.volume = 1;

      utterance.onstart = () => {
        setIsAIPlaying(true);
        stopMic();
        videoRef.current?.play();
      };

      utterance.onend = () => {
        videoRef.current?.pause();
        if (videoRef.current) videoRef.current.currentTime = 0;
        setIsAIPlaying(false);

        if (isMicOn) {
          startMic();
        }
        setTimeout(() => {
          setSubtitle("");
          resolve();
        }, 300);
      };

      setSubtitle(text);
      window.speechSynthesis.speak(utterance);
    });

  useEffect(() => {
    if (!selectedVoice) return;

    const runIntro = async () => {
      if (isIntroPhase) {
        await speakText(
          `Hi ${userName}, it's great to meet you today. I hope you're feeling confident and ready.`
        );
        await speakText(
          "I'll ask you a few questions. Just answer naturally, and take your time. Let's begin."
        );
        setIsIntroPhase(false);
      } else if (currentQuestion) {
        await new Promise((r) => setTimeout(r, 800));

        if (currentIndex === questions.length - 1) {
          await speakText("Alright, this one might be a bit more challenging.");
        }

        await speakText(currentQuestion.question);
        if (isMicOn) {
          startMic();
        }
      }
    };

    void runIntro();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [selectedVoice, isIntroPhase, currentIndex]);

  useEffect(() => {
    if (isIntroPhase || !currentQuestion) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isIntroPhase, currentIndex, currentQuestion]);

  useEffect(() => {
    if (!isIntroPhase && currentQuestion) {
      setTimeLeft(currentQuestion.timeLimit || 60);
    }
  }, [currentIndex, isIntroPhase, currentQuestion]);

  useEffect(() => {
    if (!("webkitSpeechRecognition" in window)) return;

    const recognition = new window.webkitSpeechRecognition();
    recognition.lang = "en-US";
    recognition.continuous = true;
    recognition.interimResults = false;

    recognition.onresult = (event) => {
      const transcript =
        event.results[event.results.length - 1][0].transcript;
      setAnswer((prev) => `${prev} ${transcript}`);
    };

    recognitionRef.current = recognition;
  }, []);

  const startMic = () => {
    if (recognitionRef.current && !isAIPlaying) {
      try {
        recognitionRef.current.start();
      } catch {
        // ignore
      }
    }
  };

  const stopMic = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop();
    }
  };

  const toggleMic = () => {
    if (isMicOn) {
      stopMic();
    } else {
      startMic();
    }
    setIsMicOn(!isMicOn);
  };

  const submitAnswer = async () => {
    if (isSubmitting) return;
    stopMic();
    setIsSubmitting(true);

    try {
      const result = await axios.post("/api/interview/submit-answer", {
        interviewId,
        questionIndex: currentIndex,
        answer,
        timeTaken: currentQuestion.timeLimit - timeLeft,
      });

      setFeedback(result.data.feedback);
      void speakText(result.data.feedback);
    } catch (error) {
      console.error(error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const finishInterview = async () => {
    stopMic();
    setIsMicOn(false);
    try {
      const result = await axios.post("/api/interview/finish", {
        interviewId,
      });
      onFinish(result.data);
    } catch (error) {
      console.error(error);
    }
  };

  const handleNext = async () => {
    setAnswer("");
    setFeedback("");

    if (currentIndex + 1 >= questions.length) {
      await finishInterview();
      return;
    }

    await speakText("Alright, let's move to the next question.");
    setCurrentIndex((prev) => prev + 1);
    setTimeout(() => {
      if (isMicOn) startMic();
    }, 500);
  };

  useEffect(() => {
    if (isIntroPhase || !currentQuestion) return;
    if (timeLeft === 0 && !isSubmitting && !feedback) {
      void submitAnswer();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [timeLeft]);

  useEffect(() => {
    return () => {
      if (recognitionRef.current) {
        recognitionRef.current.stop();
        recognitionRef.current.abort();
      }
      window.speechSynthesis.cancel();
    };
  }, []);

  return (
    <div className="flex items-center justify-center bg-transparent py-4 relative z-10 w-full px-4">
      <div className="w-full max-w-7xl min-h-[85vh] bg-card/40 backdrop-blur-3xl rounded-[48px] border border-white/5 shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)] flex flex-col lg:flex-row overflow-hidden">
        
        {/* Left Sidebar: AI Visualization */}
        <div className="w-full lg:w-[40%] bg-slate-900/50 backdrop-blur-md flex flex-col items-center p-8 space-y-8 border-r border-white/5">
          <div className="w-full relative group">
            <div className="absolute inset-0 bg-emerald-500/20 blur-[60px] opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative rounded-[32px] overflow-hidden border-2 border-white/10 shadow-2xl bg-black">
              <video
                src={videoSource}
                ref={videoRef}
                muted
                playsInline
                preload="auto"
                className="w-full h-auto object-cover opacity-90"
              />
              <div className="absolute top-6 left-6 flex items-center gap-2 bg-black/40 backdrop-blur-xl px-4 py-2 rounded-full border border-white/10">
                 <div className="w-2 h-2 bg-red-500 rounded-full animate-pulse" />
                 <span className="text-[10px] font-black uppercase tracking-widest text-white/80">AI Interaction Active</span>
              </div>
            </div>
          </div>

          {subtitle && (
            <motion.div 
               initial={{ opacity: 0, y: 10 }}
               animate={{ opacity: 1, y: 0 }}
               className="w-full bg-emerald-500/5 border border-emerald-500/10 rounded-3xl p-6 shadow-inner"
            >
              <p className="text-emerald-400 text-sm md:text-md italic font-bold text-center leading-relaxed">
                &quot;{subtitle}&quot;
              </p>
            </motion.div>
          )}

          <div className="w-full bg-slate-900/80 border border-white/5 rounded-[32px] shadow-2xl p-8 space-y-6">
            <div className="flex justify-between items-center">
              <span className="text-xs font-black uppercase tracking-widest text-slate-500">System Priority</span>
              {isAIPlaying ? (
                <div className="flex items-center gap-2 text-emerald-400">
                    <BsCpu className="animate-spin-slow" />
                    <span className="text-xs font-black uppercase">Thinking...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-sky-400">
                    <BsBroadcast className="animate-pulse" />
                    <span className="text-xs font-black uppercase">Listening...</span>
                </div>
              )}
            </div>

            <div className="h-px bg-white/5" />

            <div className="flex justify-center py-2">
              <Timer timeLeft={timeLeft} totalTime={currentQuestion?.timeLimit} />
            </div>

            <div className="h-px bg-white/5" />

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-slate-800/50 p-4 rounded-2xl border border-white/5 text-center">
                <span className="text-3xl font-black text-emerald-500 block">
                  {currentIndex + 1}
                </span>
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">
                  Current
                </span>
              </div>

              <div className="bg-slate-800/50 p-4 rounded-2xl border border-white/5 text-center">
                <span className="text-3xl font-black text-white/50 block">
                  {questions.length}
                </span>
                <span className="text-[10px] text-slate-500 font-black uppercase tracking-widest">
                  Total
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content: Answer Terminal */}
        <div className="flex-1 flex flex-col p-8 md:p-12 relative bg-transparent">
          <div className="flex items-center justify-between mb-10">
            <h2 className="text-2xl font-black text-white tracking-tight flex items-center gap-3">
              Technical Challenge <span className="text-emerald-500">Scoring</span>
            </h2>
            <div className="bg-emerald-500/10 text-emerald-500 px-4 py-1.5 rounded-full text-xs font-black uppercase tracking-wider border border-emerald-500/20">
              Live Mock session
            </div>
          </div>

          {!isIntroPhase && (
            <motion.div 
               initial={{ opacity: 0, x: 20 }}
               animate={{ opacity: 1, x: 0 }}
               className="relative mb-10 bg-slate-900/50 p-8 rounded-[32px] border border-white/5 shadow-inner group"
            >
              <div className="absolute -top-3 left-8 bg-emerald-600 px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-tighter text-white shadow-xl">
                 Active Query
              </div>
              <p className="text-xs font-black text-emerald-500 mb-2 uppercase tracking-[2px]">
                Targeting Role Fit
              </p>
              <div className="text-xl md:text-2xl font-black text-white leading-relaxed tracking-tight group-hover:text-emerald-400 transition-colors duration-500">
                {currentQuestion?.question}
              </div>
            </motion.div>
          )}

          <div className="flex-1 flex flex-col relative">
            <textarea
              placeholder="Start speaking or type your detailed response here..."
              onChange={(e) => setAnswer(e.target.value)}
              value={answer}
              className="flex-1 bg-slate-900/80 p-8 rounded-[40px] resize-none outline-none border border-white/5 focus:border-emerald-500/50 focus:ring-4 focus:ring-emerald-600/10 transition-all text-white font-medium text-lg leading-relaxed placeholder:text-slate-600 shadow-inner"
            />
            {isMicOn && (
               <div className="absolute bottom-6 right-8 flex items-center gap-3 bg-emerald-600/10 border border-emerald-500/30 px-5 py-2 rounded-full animate-bounce">
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                  <span className="text-[10px] font-black text-emerald-500 uppercase tracking-tighter">Microphone Live</span>
               </div>
            )}
          </div>

          {!feedback ? (
            <div className="flex items-center gap-6 mt-10">
              <motion.button
                onClick={toggleMic}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`w-16 h-16 flex items-center justify-center rounded-2xl transition-all shadow-2xl ${isMicOn ? 'bg-emerald-600 text-white shadow-emerald-600/20' : 'bg-slate-800 text-slate-400'}`}
              >
                {isMicOn ? (
                  <FaMicrophone size={24} />
                ) : (
                  <FaMicrophoneSlash size={24} />
                )}
              </motion.button>

              <motion.button
                onClick={() => void submitAnswer()}
                disabled={isSubmitting || !answer.trim()}
                whileHover={{ scale: 1.02, boxShadow: "0 20px 40px -10px rgba(16,185,129,0.3)" }}
                whileTap={{ scale: 0.98 }}
                className="flex-1 bg-emerald-600 hover:bg-emerald-500 text-white h-16 rounded-[24px] shadow-xl transition-all font-black text-xl disabled:bg-slate-800 disabled:text-slate-600 disabled:shadow-none"
              >
                {isSubmitting ? "Processing AI Feedback..." : "Submit Answer"}
              </motion.button>
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-10 bg-emerald-500/5 border border-emerald-500/20 p-8 rounded-[40px] shadow-2xl backdrop-blur-sm"
            >
              <div className="flex items-center gap-2 mb-4">
                 <div className="bg-emerald-500 w-2 h-6 rounded-full" />
                 <h4 className="font-black text-emerald-500 uppercase tracking-widest text-xs">AI Insight</h4>
              </div>
              <p className="text-slate-200 font-bold text-lg mb-8 leading-relaxed italic">&quot;{feedback}&quot;</p>
              <button
                onClick={() => void handleNext()}
                className="w-full bg-emerald-600 hover:bg-emerald-500 text-white h-16 rounded-[24px] shadow-xl transition-all flex items-center justify-center gap-3 font-black text-xl active:scale-95"
              >
                Next Challenge <BsArrowRight size={24} />
              </button>
            </motion.div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Step2Interview;


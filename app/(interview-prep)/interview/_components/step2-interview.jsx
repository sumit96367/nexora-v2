"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "motion/react";
import { FaMicrophone, FaMicrophoneSlash } from "react-icons/fa";
import { BsArrowRight, BsBroadcast, BsCpu } from "react-icons/bs";
import axios from "axios";
import Timer from "./timer";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldButton } from "@/components/ui/gold-button";
import { GoldBadge } from "@/components/ui/gold-badge";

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
    <div className="flex items-center justify-center min-h-[85vh] p-4 w-full">
      <GlassCard hover={false} className="w-full max-w-7xl h-auto overflow-hidden flex flex-col lg:flex-row p-0">
        
        {/* Left Sidebar: AI Visualization */}
        <div className="w-full lg:w-5/12 bg-[#1A1A26]/50 flex flex-col items-center p-8 space-y-6 border-b lg:border-b-0 lg:border-r border-[rgba(255,255,255,0.06)]">
          <div className="w-full relative group">
            <div className="relative rounded-[2rem] overflow-hidden border border-[rgba(201,168,76,0.2)] shadow-2xl bg-black/50 aspect-square md:aspect-auto md:h-[350px]">
              <div className="absolute inset-0 bg-transparent mix-blend-color-burn pointer-events-none" style={{ backgroundImage: 'var(--grain-pattern)', opacity: 0.2 }} />
              <video
                src={videoSource}
                ref={videoRef}
                muted
                playsInline
                preload="auto"
                className="w-full h-full object-cover opacity-90 sepia-[20%] hue-rotate-[-10deg]"
              />
              <div className="absolute top-5 left-5 flex items-center gap-2 bg-[#09090E]/60 backdrop-blur-md px-3 py-1.5 rounded-full border border-[rgba(255,255,255,0.1)]">
                 <div className="w-1.5 h-1.5 bg-[#4ADE80] rounded-full animate-pulse" />
                 <span className="text-[10px] font-bold uppercase tracking-wider text-[#F0EFE9]">AI Active</span>
              </div>
            </div>
          </div>

          {subtitle && (
            <div className="w-full bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.05)] rounded-2xl p-5 fade-in">
              <p className="text-[#F0EFE9] text-sm md:text-base italic font-serif leading-relaxed text-center opacity-90">
                &ldquo;{subtitle}&rdquo;
              </p>
            </div>
          )}

          <div className="w-full bg-[#111119] border border-[rgba(255,255,255,0.06)] rounded-[2rem] p-6 space-y-6 flex-1 flex flex-col justify-between">
            <div className="flex justify-between items-center">
              <span className="text-label-caps text-[#7A7A8C]">System Status</span>
              {isAIPlaying ? (
                <div className="flex items-center gap-2 text-[#C9A84C]">
                    <BsCpu className="animate-spin-slow w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Processing...</span>
                </div>
              ) : (
                <div className="flex items-center gap-2 text-[#4ADE80]">
                    <BsBroadcast className="animate-pulse w-4 h-4" />
                    <span className="text-xs font-bold uppercase tracking-wider">Listening...</span>
                </div>
              )}
            </div>

            <div className="h-px bg-[rgba(255,255,255,0.06)]" />

            <div className="flex justify-center py-2">
              <Timer timeLeft={timeLeft} totalTime={currentQuestion?.timeLimit} />
            </div>

            <div className="h-px bg-[rgba(255,255,255,0.06)]" />

            <div className="grid grid-cols-2 gap-4">
              <div className="bg-[#1A1A26] p-4 rounded-xl border border-[rgba(255,255,255,0.05)] text-center flex items-center justify-center flex-col shrink-0">
                <span className="font-display text-3xl font-bold text-[#C9A84C] block leading-none">
                  {currentIndex + 1}
                </span>
                <span className="text-label-caps text-[#7A7A8C] mt-2 block">
                  Current
                </span>
              </div>

              <div className="bg-[#1A1A26] p-4 rounded-xl border border-[rgba(255,255,255,0.05)] text-center flex items-center justify-center flex-col shrink-0">
                <span className="font-display text-3xl font-bold text-[#7A7A8C] block leading-none">
                  {questions.length}
                </span>
                <span className="text-label-caps text-[#7A7A8C] mt-2 block">
                  Total
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Content: Answer Terminal */}
        <div className="flex-1 flex flex-col p-8 md:p-12 relative bg-[#111119]">
          <div className="flex items-center justify-between mb-8 md:mb-12">
            <h2 className="font-display text-2xl font-bold text-[#F0EFE9] tracking-tight">
              Technical Challenge
            </h2>
            <GoldBadge>Live Mock Session</GoldBadge>
          </div>

          {!isIntroPhase && (
            <div className="relative mb-8 bg-[#1A1A26] p-8 rounded-3xl border border-[rgba(255,255,255,0.06)] shadow-inner">
              <div className="absolute -top-3 left-6">
                <GoldBadge className="bg-[#C9A84C] text-[#09090E] border-[#C9A84C]">Active Query</GoldBadge>
              </div>
              <p className="text-label-caps text-[#C9A84C] mb-3 mt-1">
                Targeting Role Fit
              </p>
              <div className="font-display text-xl md:text-2xl font-bold text-[#F0EFE9] leading-snug tracking-tight">
                {currentQuestion?.question}
              </div>
            </div>
          )}

          <div className="flex-1 flex flex-col relative min-h-[200px]">
            <textarea
              placeholder="Start speaking or type your detailed response here..."
              onChange={(e) => setAnswer(e.target.value)}
              value={answer}
              className="flex-1 w-full bg-[#1A1A26]/50 p-6 rounded-3xl resize-none outline-none border border-[rgba(255,255,255,0.06)] focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] transition-all text-[#F0EFE9] font-medium text-lg leading-relaxed placeholder:text-[#52525B] styled-scroll"
            />
            {isMicOn && (
               <div className="absolute bottom-6 right-6 flex items-center gap-2 bg-[rgba(201,168,76,0.1)] border border-[rgba(201,168,76,0.2)] px-4 py-1.5 rounded-full z-10">
                  <div className="w-1.5 h-1.5 bg-[#C9A84C] rounded-full animate-pulse" />
                  <span className="text-[10px] font-bold text-[#C9A84C] uppercase tracking-wider">Mic Live</span>
               </div>
            )}
          </div>

          {!feedback ? (
            <div className="flex items-center gap-4 mt-8">
              <button
                onClick={toggleMic}
                className={`w-14 h-14 flex items-center justify-center rounded-[1rem] transition-all shrink-0 ${isMicOn ? 'bg-[rgba(201,168,76,0.1)] text-[#C9A84C] border border-[#C9A84C]' : 'bg-[#1A1A26] border border-[rgba(255,255,255,0.05)] text-[#7A7A8C]'}`}
              >
                {isMicOn ? (
                  <FaMicrophone size={20} />
                ) : (
                  <FaMicrophoneSlash size={20} />
                )}
              </button>

              <GoldButton
                onClick={() => void submitAnswer()}
                disabled={isSubmitting || !answer.trim()}
                className="flex-1 h-14 text-base tracking-wide font-bold"
              >
                {isSubmitting ? "Processing AI Feedback..." : "Submit Answer"}
              </GoldButton>
            </div>
          ) : (
            <div className="mt-8 bg-[rgba(201,168,76,0.05)] border border-[rgba(201,168,76,0.2)] p-6 md:p-8 rounded-3xl fade-in">
              <div className="flex items-center gap-2 mb-4">
                 <div className="bg-[#C9A84C] w-1.5 h-6 rounded-full" />
                 <h4 className="font-bold text-[#C9A84C] uppercase tracking-widest text-xs">AI Evaluation Insight</h4>
              </div>
              <p className="text-[#C8C7C0] font-serif italic text-lg mb-8 leading-relaxed">&ldquo;{feedback}&rdquo;</p>
              <GoldButton
                onClick={() => void handleNext()}
                className="w-full h-14 tracking-wide text-base flex justify-center items-center gap-2"
              >
                Next Challenge <BsArrowRight size={20} />
              </GoldButton>
            </div>
          )}
        </div>
      </GlassCard>
    </div>
  );
}

export default Step2Interview;

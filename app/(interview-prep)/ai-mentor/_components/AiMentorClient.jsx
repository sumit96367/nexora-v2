"use client";

import { useState, useRef, useEffect, useTransition } from "react";
import { getAiMentorSession, createAiMentorSession, sendAiMentorMessage } from "@/actions/aiMentor";
import { format } from "date-fns";
import { Send, Plus, MessageSquare, Loader2, Sparkles, User as UserIcon } from "lucide-react";
import { toast } from "sonner";
import { motion, AnimatePresence } from "motion/react";

export default function AiMentorClient({ initialSessions }) {
  const [sessions, setSessions] = useState(initialSessions || []);
  const [activeSessionId, setActiveSessionId] = useState(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState("");
  const [isPending, startTransition] = useTransition();
  const [isLoadingSession, setIsLoadingSession] = useState(false);
  const endOfMessagesRef = useRef(null);

  // Auto-scroll to bottom of messages
  useEffect(() => {
    endOfMessagesRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isPending]);

  const loadSession = async (id) => {
    setIsLoadingSession(true);
    const session = await getAiMentorSession(id);
    if (session) {
      setActiveSessionId(id);
      setMessages(session.messages || []);
    } else {
      toast.error("Could not load session");
    }
    setIsLoadingSession(false);
  };

  const handleNewSession = () => {
    setActiveSessionId(null);
    setMessages([]);
  };

  const handleSend = () => {
    if (!input.trim()) return;
    const userMessage = input.trim();
    setInput("");

    // Optimistic user message
    const tempMsg = { role: "user", content: userMessage, timestamp: new Date().toISOString() };
    setMessages((prev) => [...prev, tempMsg]);

    startTransition(async () => {
      if (!activeSessionId) {
        // Create new session
        const res = await createAiMentorSession(userMessage);
        if (res.error) {
          toast.error(res.error);
          setMessages((prev) => prev.slice(0, -1)); // revert
          return;
        }
        setActiveSessionId(res.session.id);
        setMessages(res.session.messages);
        setSessions((prev) => [res.session, ...prev]);
      } else {
        // Continue existing session
        const res = await sendAiMentorMessage(activeSessionId, userMessage);
        if (res.error) {
          toast.error(res.error);
          setMessages((prev) => prev.slice(0, -1)); // revert
          return;
        }
        setMessages(res.messages);
      }
    });
  };

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 h-[calc(100vh-140px)]">
      <div className="flex flex-col md:flex-row h-full gap-6">

        {/* Sidebar */}
        <div className="w-full md:w-72 flex-shrink-0 flex flex-col bg-[#111118] border border-[rgba(255,255,255,0.06)] rounded-3xl overflow-hidden h-[30vh] md:h-full">
          <div className="p-4 border-b border-[rgba(255,255,255,0.06)]">
            <button
              onClick={handleNewSession}
              className="w-full flex items-center justify-center gap-2 bg-[#C9A84C] text-[#09090E] font-bold rounded-xl py-3 hover:bg-[#E8C96A] transition-colors"
            >
              <Plus className="w-4 h-4" /> New Conversation
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-2 space-y-1 custom-scrollbar">
            {sessions.map((ses) => (
              <button
                key={ses.id}
                onClick={() => loadSession(ses.id)}
                className={`w-full text-left flex items-start gap-3 p-3 rounded-xl transition-colors ${
                  activeSessionId === ses.id ? "bg-[rgba(201,168,76,0.1)] border-[rgba(201,168,76,0.3)]" : "hover:bg-[rgba(255,255,255,0.02)]"
                }`}
              >
                <MessageSquare className={`w-5 h-5 shrink-0 mt-0.5 ${activeSessionId === ses.id ? 'text-[#C9A84C]' : 'text-[#7A7A8C]'}`} />
                <div className="overflow-hidden">
                  <p className={`text-sm font-medium truncate ${activeSessionId === ses.id ? 'text-[#C9A84C]' : 'text-[#C8C7C0]'}`}>
                    {ses.title}
                  </p>
                  <p className="text-[10px] text-[#7A7A8C] mt-1">{format(new Date(ses.createdAt), "MMM d, yyyy")}</p>
                </div>
              </button>
            ))}
            {sessions.length === 0 && (
              <div className="text-center p-6 text-[#7A7A8C] text-sm">No recent conversations.</div>
            )}
          </div>
        </div>

        {/* Chat Area */}
        <div className="flex-1 flex flex-col bg-[#111118] border border-[rgba(255,255,255,0.06)] rounded-3xl overflow-hidden relative">
          
          {/* Messages */}
          <div className="flex-1 overflow-y-auto p-4 md:p-8 space-y-6 custom-scrollbar">
            {isLoadingSession ? (
              <div className="h-full flex items-center justify-center text-[#7A7A8C]">
                <Loader2 className="w-8 h-8 animate-spin" />
              </div>
            ) : messages.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center max-w-md mx-auto">
                <div className="w-20 h-20 rounded-full bg-[rgba(201,168,76,0.1)] flex items-center justify-center mb-6">
                  <Sparkles className="w-10 h-10 text-[#C9A84C]" />
                </div>
                <h2 className="text-2xl font-display font-bold text-[#F0EFE9] mb-2">Your Expert Career Mentor</h2>
                <p className="text-[#7A7A8C]">Ask about career transitions, negotiate a salary, optimize your resume, or prepare for an interview.</p>
              </div>
            ) : (
              <AnimatePresence initial={false}>
                {messages.map((msg, i) => {
                  const isUser = msg.role === "user";
                  return (
                    <motion.div
                      key={i}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`flex items-start gap-4 ${isUser ? "flex-row-reverse" : ""}`}
                    >
                      <div className={`shrink-0 w-8 h-8 rounded-full flex items-center justify-center ${isUser ? "bg-[#252530] text-[#7A7A8C]" : "bg-[rgba(201,168,76,0.15)] text-[#C9A84C]"}`}>
                        {isUser ? <UserIcon className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                      </div>
                      <div className={`max-w-[85%] md:max-w-[75%] ${isUser ? "text-right" : ""}`}>
                        <div className={`inline-block rounded-2xl p-4 text-sm whitespace-pre-wrap leading-relaxed ${isUser ? "bg-[#2A2A38] text-[#F0EFE9] text-left rounded-tr-sm" : "bg-[#0A0A0F] border border-[rgba(201,168,76,0.2)] text-[#C8C7C0] rounded-tl-sm"}`}>
                          {msg.content}
                        </div>
                        <div className={`text-[10px] text-[#7A7A8C] mt-2 ${isUser ? "mr-1" : "ml-1"}`}>
                          {format(new Date(msg.timestamp), "h:mm a")}
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </AnimatePresence>
            )}
            {isPending && (
              <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex items-start gap-4">
                <div className="shrink-0 w-8 h-8 rounded-full bg-[rgba(201,168,76,0.15)] text-[#C9A84C] flex items-center justify-center">
                  <Sparkles className="w-4 h-4" />
                </div>
                <div className="bg-[#0A0A0F] border border-[rgba(201,168,76,0.2)] rounded-2xl rounded-tl-sm p-4 w-16 flex items-center justify-center">
                  <Loader2 className="w-4 h-4 text-[#C9A84C] animate-spin" />
                </div>
              </motion.div>
            )}
            <div ref={endOfMessagesRef} />
          </div>

          {/* Input Area */}
          <div className="p-4 bg-[#0A0A0F] border-t border-[rgba(255,255,255,0.06)]">
            <div className="relative max-w-4xl mx-auto">
              <textarea
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && !e.shiftKey) {
                    e.preventDefault();
                    handleSend();
                  }
                }}
                placeholder="Ask your mentor anything... (Press Enter to send)"
                className="w-full bg-[#111118] border border-[rgba(255,255,255,0.1)] rounded-2xl py-4 pl-4 pr-16 text-[#F0EFE9] text-sm resize-none focus:outline-none focus:border-[rgba(201,168,76,0.5)] transition-colors h-14 min-h-[56px] overflow-hidden"
                disabled={isPending}
              />
              <button
                onClick={handleSend}
                disabled={!input.trim() || isPending}
                className="absolute right-2 top-1/2 -translate-y-1/2 p-2.5 bg-[#C9A84C] text-[#09090E] rounded-xl hover:bg-[#E8C96A] disabled:opacity-50 transition-all font-bold"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="text-center mt-3">
              <p className="text-[10px] text-[#7A7A8C]">AI mentor responses are generated based on your profile context.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

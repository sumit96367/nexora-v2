import React from 'react'
import Image from 'next/image'

const AuthLayout = ({ children }) => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-[#09090E] relative overflow-hidden">
      {/* Background glow for mobile */}
      <div 
        className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full pointer-events-none" 
        style={{ background: "radial-gradient(circle, rgba(201,168,76,0.12) 0%, transparent 70%)", filter: "blur(100px)" }} 
      />

      <div className="w-full max-w-[1200px] flex rounded-[2rem] overflow-hidden border border-[rgba(255,255,255,0.06)] bg-[#111119] shadow-2xl relative z-10 mx-6 min-h-[700px]">
        {/* Left Panel - Hidden on Mobile */}
        <div className="hidden lg:flex w-1/2 flex-col justify-between relative p-12 overflow-hidden border-r border-[rgba(255,255,255,0.04)]">
          {/* Internal background glow */}
          <div 
            className="absolute -top-40 -left-40 w-[600px] h-[600px] rounded-full pointer-events-none" 
            style={{ background: "radial-gradient(circle, rgba(201,168,76,0.1) 0%, transparent 70%)", filter: "blur(80px)" }} 
          />
          
          <div className="relative z-10">
            <div className="font-display text-2xl font-bold tracking-tight text-[#F0EFE9] mb-16">
              <span className="gold-gradient-text">N</span>exora
            </div>

            <blockquote className="font-display text-[2.5rem] leading-[1.15] text-[#F0EFE9] max-w-md mt-auto mb-16 font-semibold tracking-tight">
              &ldquo;Architecting the <span className="gold-gradient-text italic">future</span> of your technical excellence.&rdquo;
            </blockquote>

            <div className="space-y-6">
              {[
                "AI-Powered Career Intelligence",
                "Personalized Interview Prep",
                "Smart Resume Optimization"
              ].map((text, i) => (
                <div key={i} className="flex items-center gap-4 text-[#C8C7C0]">
                  <div className="w-6 h-6 rounded-full border border-[rgba(201,168,76,0.3)] bg-[rgba(201,168,76,0.1)] flex items-center justify-center shrink-0">
                    <div className="w-2 h-2 rounded-full bg-[#C9A84C]" />
                  </div>
                  <span className="font-medium">{text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Panel - Form Area */}
        <div className="w-full lg:w-1/2 flex items-center justify-center p-8 sm:p-12 relative bg-[#1A1A26]/50">
          <div className="w-full max-w-md flex flex-col items-center">
            {children}
          </div>
        </div>
      </div>
    </div>
  )
}

export default AuthLayout;
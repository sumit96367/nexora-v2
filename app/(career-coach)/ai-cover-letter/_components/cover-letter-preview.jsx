"use client";

import React from "react";
import MDEditor from "@uiw/react-md-editor";
import { GlassCard } from "@/components/ui/glass-card";

const CoverLetterPreview = ({ content }) => {
  return (
    <GlassCard hover={false} className="p-0 overflow-hidden bg-[#111119]">
      <div className="bg-white p-6 sm:p-12 md:p-16 min-h-[800px]">
        <MDEditor 
          value={content} 
          preview="preview" 
          height={800} 
          className="!bg-white text-black resume-md-editor"
          style={{
            backgroundColor: 'white',
            border: 'none',
            color: 'black',
            fontFamily: "var(--font-body), sans-serif"
          }}
        />
      </div>
    </GlassCard>
  );
};

export default CoverLetterPreview;
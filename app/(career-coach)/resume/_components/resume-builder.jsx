"use client";

import { useState, useEffect } from "react";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  AlertTriangle,
  Download,
  Edit,
  Loader2,
  Monitor,
  Save,
  Sparkles,
} from "lucide-react";
import { toast } from "sonner";
import MDEditor from "@uiw/react-md-editor";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { saveResume } from "@/actions/resume";
import { EntryForm } from "./entry-form";
import useFetch from "@/hooks/use-fetch";
import { useUser } from "@clerk/nextjs";
import { entriesToMarkdown } from "@/app/lib/helper";
import { resumeSchema } from "@/app/lib/schema";
import html2pdf from "html2pdf.js/dist/html2pdf.min.js";
import { motion } from "motion/react";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldButton } from "@/components/ui/gold-button";
import { OutlineButton } from "@/components/ui/outline-button";
import { GoldBadge } from "@/components/ui/gold-badge";

export default function ResumeBuilder({ initialContent }) {
  const [activeTab, setActiveTab] = useState("edit");
  const [previewContent, setPreviewContent] = useState(initialContent);
  const { user } = useUser();
  const [resumeMode, setResumeMode] = useState("preview");

  const {
    control,
    register,
    handleSubmit,
    watch,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(resumeSchema),
    defaultValues: {
      contactInfo: {},
      summary: "",
      skills: "",
      experience: [],
      education: [],
      projects: [],
    },
  });

  const {
    loading: isSaving,
    fn: saveResumeFn,
    data: saveResult,
    error: saveError,
  } = useFetch(saveResume);

  const formValues = watch();

  useEffect(() => {
    if (initialContent) setActiveTab("preview");
  }, [initialContent]);

  useEffect(() => {
    if (activeTab === "edit") {
      const newContent = getCombinedContent();
      setPreviewContent(newContent ? newContent : initialContent);
    }
  }, [formValues, activeTab]);

  useEffect(() => {
    if (saveResult && !isSaving) {
      toast.success("Resume saved successfully!");
    }
    if (saveError) {
      toast.error(saveError.message || "Failed to save resume");
    }
  }, [saveResult, saveError, isSaving]);

  const getContactMarkdown = () => {
    const { contactInfo } = formValues;
    const parts = [];
    if (contactInfo.email) parts.push(`📧 ${contactInfo.email}`);
    if (contactInfo.mobile) parts.push(`📱 ${contactInfo.mobile}`);
    if (contactInfo.linkedin)
      parts.push(`💼 [LinkedIn](${contactInfo.linkedin})`);
    if (contactInfo.github) parts.push(`[GitHub](${contactInfo.github})`);

    return parts.length > 0
      ? `## <div align="center">${user?.fullName || "Name"}</div>\n\n<div align="center">\n\n${parts.join(" | ")}\n\n</div>`
      : "";
  };

  const getCombinedContent = () => {
    const { summary, skills, experience, education, projects } = formValues;
    return [
      getContactMarkdown(),
      summary && `## Professional Summary\n\n${summary}`,
      skills && `## Skills\n\n${skills}`,
      entriesToMarkdown(experience, "Work Experience"),
      entriesToMarkdown(education, "Education"),
      entriesToMarkdown(projects, "Projects"),
    ]
      .filter(Boolean)
      .join("\n\n");
  };

  const [isGenerating, setIsGenerating] = useState(false);

  const generatePDF = async () => {
    setIsGenerating(true);
    try {
      const element = document.getElementById("resume-pdf");
      const opt = {
        margin: [15, 15],
        filename: `${user?.fullName?.replace(/\s+/g, '_') || "User"}_Resume.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2 },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      };

      await html2pdf().set(opt).from(element).save();
    } catch (error) {
      console.error("PDF generation error:", error);
    } finally {
      setIsGenerating(false);
    }
  };

  const onSubmit = async (data) => {
    try {
      const formattedContent = previewContent
        .replace(/\n/g, "\n")
        .replace(/\n\s*\n/g, "\n\n")
        .trim();
      await saveResumeFn(previewContent);
    } catch (error) {
      console.error("Save error:", error);
    }
  };

  return (
    <div data-color-mode="dark" className="h-[calc(100vh-140px)] flex flex-col xl:flex-row gap-8">
      
      {/* LEFT PANEL - EDITOR (60%) */}
      <div className="w-full xl:w-[55%] flex flex-col h-full bg-[#111119] rounded-2xl border border-[rgba(255,255,255,0.07)] overflow-hidden">
         <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between p-6 border-b border-[rgba(255,255,255,0.07)] bg-[#1A1A26]/50">
            <div>
              <GoldBadge className="mb-3">Resume Builder</GoldBadge>
              <h1 className="font-display text-2xl font-bold text-[#F0EFE9]">Smart Resume Creation</h1>
            </div>
            
            <div className="flex items-center gap-3 mt-4 sm:mt-0">
               <OutlineButton onClick={handleSubmit(onSubmit)} disabled={isSaving} className="h-10 px-5 text-sm">
                  {isSaving ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />}
                  <span>Save</span>
               </OutlineButton>
               <GoldButton onClick={generatePDF} disabled={isGenerating} className="h-10 px-5 text-sm py-0">
                  {isGenerating ? <Loader2 className="h-4 w-4 animate-spin" /> : <Download className="h-4 w-4" />}
                  <span>Export</span>
               </GoldButton>
            </div>
         </div>

         <div className="flex-1 overflow-y-auto p-6 lg:p-8 styled-scroll">
           <form onSubmit={handleSubmit(onSubmit)} className="space-y-12">
              
              {/* Contact Information */}
              <GlassCard hover={false} className="p-8">
                <h3 className="font-display text-xl font-bold text-[#F0EFE9] mb-6 flex items-center gap-3">
                   <div className="w-1.5 h-6 bg-[#C9A84C] rounded-full" />
                   Personal Information
                </h3>
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 relative z-10">
                  <div className="space-y-2">
                    <label className="text-label-caps text-[#7A7A8C]">Email Address</label>
                    <Input
                      {...register("contactInfo.email")}
                      type="email"
                      placeholder="name@domain.com"
                      className="bg-[#1A1A26] border-[rgba(255,255,255,0.07)] rounded-xl h-12 focus:ring-[#C9A84C] focus:border-[#C9A84C] text-[#F0EFE9] transition-all"
                    />
                    {errors.contactInfo?.email && (
                      <p className="text-xs text-[#F87171]">{errors.contactInfo.email.message}</p>
                    )}
                  </div>
                  <div className="space-y-2">
                    <label className="text-label-caps text-[#7A7A8C]">Phone Number</label>
                    <Input
                      {...register("contactInfo.mobile")}
                      type="tel"
                      placeholder="+1 (555) 000-0000"
                      className="bg-[#1A1A26] border-[rgba(255,255,255,0.07)] rounded-xl h-12 focus:ring-[#C9A84C] focus:border-[#C9A84C] text-[#F0EFE9] transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-label-caps text-[#7A7A8C]">LinkedIn Profile</label>
                    <Input
                      {...register("contactInfo.linkedin")}
                      type="url"
                      placeholder="linkedin.com/in/your-profile"
                      className="bg-[#1A1A26] border-[rgba(255,255,255,0.07)] rounded-xl h-12 focus:ring-[#C9A84C] focus:border-[#C9A84C] text-[#F0EFE9] transition-all"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-label-caps text-[#7A7A8C]">GitHub / Portfolio</label>
                    <Input
                      {...register("contactInfo.github")}
                      type="url"
                      placeholder="github.com/your-username"
                      className="bg-[#1A1A26] border-[rgba(255,255,255,0.07)] rounded-xl h-12 focus:ring-[#C9A84C] focus:border-[#C9A84C] text-[#F0EFE9] transition-all"
                    />
                  </div>
                </div>
              </GlassCard>

              {/* Summary */}
              <GlassCard hover={false} className="p-8">
                <h3 className="font-display text-xl font-bold text-[#F0EFE9] mb-6 flex items-center gap-3">
                   <div className="w-1.5 h-6 bg-[#C9A84C] rounded-full" />
                   Professional Summary
                </h3>
                <Controller
                  name="summary"
                  control={control}
                  render={({ field }) => (
                    <Textarea
                      {...field}
                      className="min-h-[160px] bg-[#1A1A26] border-[rgba(255,255,255,0.07)] rounded-xl p-4 focus:ring-[#C9A84C] focus:border-[#C9A84C] text-[#F0EFE9] resize-none transition-all"
                      placeholder="Craft a high-level strategic overview of your career trajectory..."
                    />
                  )}
                />
                {errors.summary && (
                  <p className="text-xs text-[#F87171] mt-2">{errors.summary.message}</p>
                )}
              </GlassCard>

              {/* Skills */}
              <GlassCard hover={false} className="p-8">
                <h3 className="font-display text-xl font-bold text-[#F0EFE9] mb-6 flex items-center gap-3">
                   <div className="w-1.5 h-6 bg-[#C9A84C] rounded-full" />
                   Core Competencies
                </h3>
                <Controller
                  name="skills"
                  control={control}
                  render={({ field }) => (
                    <Textarea
                      {...field}
                      className="min-h-[120px] bg-[#1A1A26] border-[rgba(255,255,255,0.07)] rounded-xl p-4 focus:ring-[#C9A84C] focus:border-[#C9A84C] text-[#F0EFE9] resize-none transition-all"
                      placeholder="React, TypeScript, UI/UX Design, Product Management..."
                    />
                  )}
                />
              </GlassCard>

              {/* Experience */}
              <GlassCard hover={false} className="p-8">
                <h3 className="font-display text-xl font-bold text-[#F0EFE9] mb-6 flex items-center gap-3">
                   <div className="w-1.5 h-6 bg-[#C9A84C] rounded-full" />
                   Work Experience
                </h3>
                <Controller
                  name="experience"
                  control={control}
                  render={({ field }) => (
                    <EntryForm
                      type="Experience"
                      entries={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </GlassCard>

              {/* Education */}
              <GlassCard hover={false} className="p-8">
                <h3 className="font-display text-xl font-bold text-[#F0EFE9] mb-6 flex items-center gap-3">
                   <div className="w-1.5 h-6 bg-[#C9A84C] rounded-full" />
                   Education
                </h3>
                <Controller
                  name="education"
                  control={control}
                  render={({ field }) => (
                    <EntryForm
                      type="Education"
                      entries={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </GlassCard>

              {/* Projects */}
              <GlassCard hover={false} className="p-8">
                <h3 className="font-display text-xl font-bold text-[#F0EFE9] mb-6 flex items-center gap-3">
                   <div className="w-1.5 h-6 bg-[#C9A84C] rounded-full" />
                   Projects
                </h3>
                <Controller
                  name="projects"
                  control={control}
                  render={({ field }) => (
                    <EntryForm
                      type="Project"
                      entries={field.value}
                      onChange={field.onChange}
                    />
                  )}
                />
              </GlassCard>
           </form>
         </div>
      </div>

      {/* RIGHT PANEL - LIVE PREVIEW (45%) */}
      <div className="w-full xl:w-[45%] flex flex-col h-full bg-[#111119] rounded-2xl border border-[rgba(255,255,255,0.07)] overflow-hidden">
        
        <div className="flex items-center justify-between p-6 border-b border-[rgba(255,255,255,0.07)] bg-[#1A1A26]/50 shrink-0">
           <div className="flex items-center gap-2 text-[#7A7A8C]">
              <Monitor className="w-4 h-4 text-[#C9A84C]" />
              <span className="text-sm font-semibold text-[#F0EFE9]">Live Preview</span>
           </div>
           
           <button
              type="button"
              className="text-[#7A7A8C] hover:text-[#C9A84C] transition-colors text-sm flex items-center gap-2"
              onClick={() => setResumeMode(resumeMode === "preview" ? "edit" : "preview")}
            >
              {resumeMode === "preview" ? (
                <><Edit className="h-4 w-4" /> Markdown Mode</>
              ) : (
                <><Monitor className="h-4 w-4" /> Visual Preview</>
              )}
            </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 sm:p-8 bg-[#09090E] styled-scroll">
          {resumeMode !== "preview" && (
            <motion.div 
               initial={{ opacity: 0, y: -10 }}
               animate={{ opacity: 1, y: 0 }}
               className="flex p-4 gap-3 items-center bg-[rgba(251,191,36,0.1)] border border-[rgba(251,191,36,0.2)] text-[#FBBF24] rounded-xl mb-6"
            >
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Manual overrides in Markdown mode bypass the builder form inputs.
              </span>
            </motion.div>
          )}

          <div className="bg-white rounded-xl overflow-hidden shadow-2xl min-h-[800px]">
            <MDEditor
              value={previewContent}
              onChange={setPreviewContent}
              height={800}
              preview={resumeMode}
              className="!bg-white text-black resume-md-editor"
              style={{
                backgroundColor: 'white',
                border: 'none',
                color: 'black'
              }}
            />
          </div>

          <div className="hidden">
            <div id="resume-pdf" className="p-10 bg-white">
              <MDEditor.Markdown
                source={previewContent}
                style={{
                  background: "white",
                  color: "black",
                  padding: "10mm",
                  fontFamily: "var(--font-body), sans-serif",
                  lineHeight: "1.6"
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
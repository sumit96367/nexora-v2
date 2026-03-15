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
import { Button } from "@/components/ui/button";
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

  // Watch form fields for preview updates
  const formValues = watch();

  useEffect(() => {
    if (initialContent) setActiveTab("preview");
  }, [initialContent]);

  // Update preview content when form values change
  useEffect(() => {
    if (activeTab === "edit") {
      const newContent = getCombinedContent();
      setPreviewContent(newContent ? newContent : initialContent);
    }
  }, [formValues, activeTab]);

  // Handle save result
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
      ? `## <div align="center">${user.fullName}</div>
        \n\n<div align="center">\n\n${parts.join(" | ")}\n\n</div>`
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
        filename: `${user.fullName.replace(/\s+/g, '_')}_Resume.pdf`,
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
        .replace(/\n/g, "\n") // Normalize newlines
        .replace(/\n\s*\n/g, "\n\n") // Normalize multiple newlines to double newlines
        .trim();

      console.log(previewContent, formattedContent);
      await saveResumeFn(previewContent);
    } catch (error) {
      console.error("Save error:", error);
    }
  };

  return (
    <div data-color-mode="dark" className="space-y-10 pb-20">
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-6">
        <div>
           <motion.div 
             initial={{ opacity: 0, x: -20 }}
             animate={{ opacity: 1, x: 0 }}
             className="flex items-center gap-3 text-emerald-500 mb-2"
           >
              <Sparkles className="w-5 h-5 animate-pulse" />
              <span className="text-xs font-black uppercase tracking-[4px]">Elite Resume Engine</span>
           </motion.div>
           <h1 className="text-5xl md:text-7xl font-black text-white tracking-tighter leading-none">
             High-Impact <span className="text-emerald-500">Resume</span>
           </h1>
        </div>
        
        <div className="flex items-center gap-4">
          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button
              variant="outline"
              onClick={handleSubmit(onSubmit)}
              disabled={isSaving}
              className="bg-card/40 border-white/10 hover:bg-emerald-500 hover:text-white transition-all rounded-2xl h-14 px-8 font-black flex items-center gap-2"
            >
              {isSaving ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Syncing...
                </>
              ) : (
                <>
                  <Save className="h-4 w-4" />
                  Save Draft
                </>
              )}
            </Button>
          </motion.div>

          <motion.div whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }}>
            <Button 
              onClick={generatePDF} 
              disabled={isGenerating}
              className="bg-emerald-600 hover:bg-emerald-500 text-white rounded-2xl h-14 px-8 font-black flex items-center gap-2 shadow-2xl shadow-emerald-900/20 transition-all border-none"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  Compiling...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4" />
                  Export PDF
                </>
              )}
            </Button>
          </motion.div>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-8">
        <TabsList className="bg-slate-900/50 p-1.5 rounded-2xl border border-white/5 h-16 w-fit backdrop-blur-xl">
          <TabsTrigger value="edit" className="rounded-xl px-10 font-bold data-[state=active]:bg-emerald-500 data-[state=active]:text-white h-full transition-all tracking-tight">
            Strategic Input
          </TabsTrigger>
          <TabsTrigger value="preview" className="rounded-xl px-10 font-bold data-[state=active]:bg-emerald-500 data-[state=active]:text-white h-full transition-all tracking-tight">
            Design Preview
          </TabsTrigger>
        </TabsList>

        <TabsContent value="edit" className="space-y-10">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-12 animate-in fade-in slide-in-from-bottom-4 duration-700">
            {/* Contact Information */}
            <div className="bg-card/40 backdrop-blur-3xl p-10 rounded-[40px] border border-white/5 shadow-2xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-64 h-64 bg-emerald-500/5 rounded-full blur-[100px] -mr-32 -mt-32" />
              <h3 className="text-sm font-black text-emerald-500 uppercase tracking-[3px] mb-8 flex items-center gap-3">
                 <div className="w-8 h-px bg-emerald-500/30" /> Contact Foundation
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 relative z-10">
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Professional Email</label>
                  <Input
                    {...register("contactInfo.email")}
                    type="email"
                    placeholder="name@domain.com"
                    className="bg-slate-900/80 border-white/5 rounded-2xl h-14 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all font-medium text-white"
                  />
                  {errors.contactInfo?.email && (
                    <p className="text-xs text-red-500 font-bold ml-1 uppercase tracking-tighter">
                      {errors.contactInfo.email.message}
                    </p>
                  )}
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Mobile Interface</label>
                  <Input
                    {...register("contactInfo.mobile")}
                    type="tel"
                    placeholder="+x xxx xxx xxxx"
                    className="bg-slate-900/80 border-white/5 rounded-2xl h-14 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all font-medium text-white"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">LinkedIn Profile</label>
                  <Input
                    {...register("contactInfo.linkedin")}
                    type="url"
                    placeholder="linkedin.com/in/your-profile"
                    className="bg-slate-900/80 border-white/5 rounded-2xl h-14 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all font-medium text-white"
                  />
                </div>
                <div className="space-y-3">
                  <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Network Repository (GitHub)</label>
                  <Input
                    {...register("contactInfo.github")}
                    type="url"
                    className="bg-slate-900/80 border-white/5 rounded-2xl h-14 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all font-medium text-white"
                  />
                </div>
              </div>
            </div>

            {/* Summary */}
            <div className="bg-card/40 backdrop-blur-3xl p-10 rounded-[40px] border border-white/5 shadow-2xl relative overflow-hidden group">
               <h3 className="text-sm font-black text-emerald-500 uppercase tracking-[3px] mb-8 flex items-center gap-3">
                 <div className="w-8 h-px bg-emerald-500/30" /> Executive Narrative
              </h3>
              <Controller
                name="summary"
                control={control}
                render={({ field }) => (
                  <Textarea
                    {...field}
                    className="min-h-[160px] bg-slate-900/80 border-white/5 rounded-3xl p-6 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all text-lg font-medium tracking-tight text-white leading-relaxed resize-none"
                    placeholder="Craft a high-level strategic overview of your career trajectory..."
                  />
                )}
              />
              {errors.summary && (
                <p className="text-xs text-red-500 font-bold mt-3 uppercase tracking-tighter">{errors.summary.message}</p>
              )}
            </div>

            {/* Skills */}
            <div className="bg-card/40 backdrop-blur-3xl p-10 rounded-[40px] border border-white/5 shadow-2xl">
               <h3 className="text-sm font-black text-emerald-500 uppercase tracking-[3px] mb-8 flex items-center gap-3">
                 <div className="w-8 h-px bg-emerald-500/30" /> Core Competencies
              </h3>
              <Controller
                name="skills"
                control={control}
                render={({ field }) => (
                  <Textarea
                    {...field}
                    className="min-h-[120px] bg-slate-900/80 border-white/5 rounded-3xl p-6 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all text-lg font-medium text-white leading-relaxed"
                    placeholder="System Architect, Python, AWS, Neural Networks..."
                  />
                )}
              />
            </div>

            {/* Experience */}
            <div className="bg-card/40 backdrop-blur-3xl p-10 rounded-[40px] border border-white/5 shadow-2xl">
               <h3 className="text-sm font-black text-emerald-500 uppercase tracking-[3px] mb-8 flex items-center gap-3">
                 <div className="w-8 h-px bg-emerald-500/30" /> Professional Trajectory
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
            </div>

            {/* Education */}
            <div className="bg-card/40 backdrop-blur-3xl p-10 rounded-[40px] border border-white/5 shadow-2xl">
               <h3 className="text-sm font-black text-emerald-500 uppercase tracking-[3px] mb-8 flex items-center gap-3">
                 <div className="w-8 h-px bg-emerald-500/30" /> Academic Foundation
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
            </div>

            {/* Projects */}
            <div className="bg-card/40 backdrop-blur-3xl p-10 rounded-[40px] border border-white/5 shadow-2xl">
               <h3 className="text-sm font-black text-emerald-500 uppercase tracking-[3px] mb-8 flex items-center gap-3">
                 <div className="w-8 h-px bg-emerald-500/30" /> Strategic Initiatives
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
            </div>
          </form>
        </TabsContent>

        <TabsContent value="preview" className="space-y-6 animate-in fade-in zoom-in-95 duration-700">
          <div className="flex items-center justify-between px-4">
             <div className="flex items-center gap-2 text-slate-500">
                <Monitor className="w-4 h-4" />
                <span className="text-xs font-black uppercase tracking-widest">Real-time Visualization</span>
             </div>
             
             <Button
                variant="link"
                type="button"
                className="text-emerald-500 font-black hover:text-emerald-400 p-0 h-auto"
                onClick={() =>
                  setResumeMode(resumeMode === "preview" ? "edit" : "preview")
                }
              >
                {resumeMode === "preview" ? (
                  <span className="flex items-center gap-2">
                    <Edit className="h-4 w-4" /> Switch to Source Markdown
                  </span>
                ) : (
                  <span className="flex items-center gap-2">
                    <Monitor className="h-4 w-4" /> Switch to Interactive Preview
                  </span>
                )}
              </Button>
          </div>

          {resumeMode !== "preview" && (
            <motion.div 
               initial={{ opacity: 0, y: -10 }}
               animate={{ opacity: 1, y: 0 }}
               className="flex p-5 gap-3 items-center bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-2xl mx-4 mb-4"
            >
              <AlertTriangle className="h-5 w-5 shrink-0" />
              <span className="text-xs font-bold font-black uppercase tracking-tighter">
                Manual overrides in Markdown mode will bypass the Strategic Input form. Use with precision.
              </span>
            </motion.div>
          )}

          <div className="bg-card/40 backdrop-blur-3xl rounded-[48px] border border-white/5 overflow-hidden shadow-[0_50px_100px_-20px_rgba(0,0,0,0.5)]">
            <MDEditor
              value={previewContent}
              onChange={setPreviewContent}
              height={800}
              preview={resumeMode}
              className="bg-transparent"
              style={{
                backgroundColor: 'transparent',
                border: 'none'
              }}
            />
          </div>

          <div className="hidden">
            <div id="resume-pdf" className="p-10">
              <MDEditor.Markdown
                source={previewContent}
                style={{
                  background: "white",
                  color: "black",
                  padding: "10mm",
                  fontFamily: "Arial, sans-serif"
                }}
              />
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
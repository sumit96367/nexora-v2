"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import { Loader2, Sparkles } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { generateCoverLetter } from "@/actions/cover-letter";
import useFetch from "@/hooks/use-fetch";
import { coverLetterSchema } from "@/app/lib/schema";
import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldButton } from "@/components/ui/gold-button";

export default function CoverLetterGenerator() {
  const router = useRouter();

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(coverLetterSchema),
  });

  const {
    loading: generating,
    fn: generateLetterFn,
    data: generatedLetter,
  } = useFetch(generateCoverLetter);

  useEffect(() => {
    if (generatedLetter) {
      toast.success("Cover letter generated successfully!");
      router.push(`/ai-cover-letter/${generatedLetter.id}`);
      reset();
    }
  }, [generatedLetter, router, reset]);

  const onSubmit = async (data) => {
    try {
      await generateLetterFn(data);
    } catch (error) {
      toast.error(error.message || "Failed to generate cover letter");
    }
  };

  return (
    <div className="space-y-6 max-w-4xl">
      <GlassCard hover={false} className="p-8">
        <div className="mb-8 border-b border-[rgba(255,255,255,0.06)] pb-6">
          <h2 className="font-display text-2xl font-bold text-[#F0EFE9] mb-2">Job Details</h2>
          <p className="text-[#7A7A8C] text-sm">
            Provide information about the position you&apos;re applying for
          </p>
        </div>
        
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="companyName" className="text-label-caps text-[#7A7A8C]">Company Name</Label>
              <Input
                id="companyName"
                placeholder="Enter company name"
                className="bg-[#1A1A26] border-[rgba(255,255,255,0.07)] rounded-xl h-12 focus:ring-[#C9A84C] focus:border-[#C9A84C] text-[#F0EFE9] transition-all placeholder:text-[rgba(255,255,255,0.2)]"
                {...register("companyName")}
              />
              {errors.companyName && (
                <p className="text-xs text-[#F87171]">{errors.companyName.message}</p>
              )}
            </div>

            <div className="space-y-2">
              <Label htmlFor="jobTitle" className="text-label-caps text-[#7A7A8C]">Job Title</Label>
              <Input
                id="jobTitle"
                placeholder="Enter job title"
                className="bg-[#1A1A26] border-[rgba(255,255,255,0.07)] rounded-xl h-12 focus:ring-[#C9A84C] focus:border-[#C9A84C] text-[#F0EFE9] transition-all placeholder:text-[rgba(255,255,255,0.2)]"
                {...register("jobTitle")}
              />
              {errors.jobTitle && (
                <p className="text-xs text-[#F87171]">{errors.jobTitle.message}</p>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="jobDescription" className="text-label-caps text-[#7A7A8C]">Job Description</Label>
            <Textarea
              id="jobDescription"
              placeholder="Paste the job description here"
              className="h-40 bg-[#1A1A26] border-[rgba(255,255,255,0.07)] rounded-xl p-4 focus:ring-[#C9A84C] focus:border-[#C9A84C] text-[#F0EFE9] transition-all placeholder:text-[rgba(255,255,255,0.2)] resize-none"
              {...register("jobDescription")}
            />
            {errors.jobDescription && (
              <p className="text-xs text-[#F87171]">{errors.jobDescription.message}</p>
            )}
          </div>

          <div className="flex justify-end pt-4 border-t border-[rgba(255,255,255,0.06)]">
            <GoldButton type="submit" disabled={generating} className={generating ? 'opacity-80' : ''}>
              {generating ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin border-[#09090E]" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-5 h-5" /> Generate Cover Letter
                </>
              )}
            </GoldButton>
          </div>
        </form>
      </GlassCard>
    </div>
  );
}
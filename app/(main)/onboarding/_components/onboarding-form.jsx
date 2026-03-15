"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Briefcase, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useFetch from "@/hooks/use-fetch";
import { onboardingSchema } from "@/app/lib/schema";
import { updateUser } from "@/actions/user";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldButton } from "@/components/ui/gold-button";
import { GoldOrb } from "@/components/ui/gold-orb";

const OnboardingForm = ({ industries }) => {
  const router = useRouter();
  const [selectedIndustry, setSelectedIndustry] = useState(null);

  const {
    loading: updateLoading,
    fn: updateUserFn,
    data: updateResult,
  } = useFetch(updateUser);

  const {
    register,
    handleSubmit,
    formState: { errors, touchedFields },
    setValue,
    watch,
  } = useForm({
    resolver: zodResolver(onboardingSchema),
  });

  const onSubmit = async (values) => {
    try {
      const formattedIndustry = `${values.industry}-${values.subIndustry
        .toLowerCase()
        .replace(/ /g, "-")}`;

      await updateUserFn({
        ...values,
        industry: formattedIndustry,
      });
    } catch (error) {
      console.error("Onboarding error:", error);
    }
  };

  useEffect(() => {
    if (updateResult?.success && !updateLoading) {
      toast.success("Profile completed successfully!");
      router.push("/dashboard");
      router.refresh();
    }
  }, [updateResult, updateLoading, router]);

  const watchIndustry = watch("industry");

  // Calculate generic progress
  const fields = ['industry', 'subIndustry', 'experience', 'skills', 'bio'];
  const completedFields = fields.filter(f => watch(f)?.toString().length > 0).length;
  // Progress relative to expected total required fields mostly
  const progressPercent = Math.min(100, Math.max(0, (completedFields / 5) * 100));

  return (
    <div className="flex items-center justify-center min-h-screen bg-[#09090E] py-20 px-4 relative overflow-hidden">
      <GoldOrb className="w-[600px] h-[600px] top-[-200px] left-1/2 -translate-x-1/2" />
      
      <div className="w-full max-w-xl relative z-10 w-full">
        {/* Step indicator */}
        <div className="flex justify-center gap-2 mb-10">
          <div className="w-12 h-1.5 rounded-full bg-[#C9A84C]" />
          <div className="w-12 h-1.5 rounded-full bg-[rgba(201,168,76,0.3)]" />
          <div className="w-12 h-1.5 rounded-full bg-[rgba(201,168,76,0.15)]" />
        </div>

        <GlassCard hover={false} className="w-full overflow-hidden p-0 rounded-[2rem]">
          {/* Progress Bar */}
          <div className="w-full h-1 bg-[rgba(255,255,255,0.05)] relative overflow-hidden">
             <div 
               className="h-full bg-gradient-to-r from-[#C9A84C] to-[#E8C96A] transition-all duration-500 ease-out" 
               style={{ width: `${progressPercent}%` }}
             />
          </div>
          
          <div className="p-8 md:p-12">
            <div className="text-center mb-10">
              <h1 className="font-display text-[2rem] text-[#F0EFE9] font-bold mb-3 tracking-tight">Complete your profile</h1>
              <p className="text-[0.9375rem] text-[#7A7A8C]">
                Help us personalize your career intelligence experience.
              </p>
            </div>

            <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="industry" className="text-label-caps text-[#7A7A8C] flex items-center gap-2 mb-2">
                    <Briefcase className="w-3.5 h-3.5 text-[#C9A84C]" /> Industry
                  </Label>
                  <Select
                    onValueChange={(value) => {
                      setValue("industry", value, { shouldValidate: true });
                      setSelectedIndustry(
                        industries.find((ind) => ind.id === value)
                      );
                      setValue("subIndustry", "", { shouldValidate: true });
                    }}
                  >
                    <SelectTrigger id="industry" className="w-full bg-[#1A1A26] border border-[rgba(255,255,255,0.07)] rounded-xl px-4 h-12 text-[#F0EFE9] focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] transition-all outline-none data-[placeholder]:text-[#7A7A8C]">
                      <SelectValue placeholder="Select an industry" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1A26] border-[rgba(255,255,255,0.07)] rounded-xl text-[#F0EFE9]">
                      <SelectGroup>
                        {industries.map((ind) => (
                          <SelectItem key={ind.id} value={ind.id} className="focus:bg-[rgba(201,168,76,0.15)] focus:text-[#F0EFE9] cursor-pointer rounded-lg m-1">
                            {ind.name}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {errors.industry && (
                    <p className="text-sm text-[#F87171] font-medium mt-1">{errors.industry.message}</p>
                  )}
                </div>

                <div className="space-y-2">
                  <Label htmlFor="experience" className="text-label-caps text-[#7A7A8C] flex items-center gap-2 mb-2">
                     <GraduationCap className="w-3.5 h-3.5 text-[#C9A84C]" /> Experience (Years)
                  </Label>
                  <Input
                    id="experience"
                    type="number"
                    min="0"
                    max="50"
                    placeholder="e.g., 5"
                    className="w-full bg-[#1A1A26] border border-[rgba(255,255,255,0.07)] rounded-xl px-4 h-12 text-[#F0EFE9] focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] transition-all outline-none placeholder:text-[#7A7A8C]"
                    {...register("experience")}
                  />
                  {errors.experience && (
                    <p className="text-sm text-[#F87171] font-medium mt-1">{errors.experience.message}</p>
                  )}
                </div>
              </div>

              {watchIndustry && (
                <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-500">
                  <Label htmlFor="subIndustry" className="text-label-caps text-[#7A7A8C] mb-2 block">Specialization</Label>
                  <Select
                    onValueChange={(value) => setValue("subIndustry", value, { shouldValidate: true })}
                  >
                    <SelectTrigger id="subIndustry" className="w-full bg-[#1A1A26] border border-[rgba(255,255,255,0.07)] rounded-xl px-4 h-12 text-[#F0EFE9] focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] transition-all outline-none data-[placeholder]:text-[#7A7A8C]">
                      <SelectValue placeholder="What is your focus area?" />
                    </SelectTrigger>
                    <SelectContent className="bg-[#1A1A26] border-[rgba(255,255,255,0.07)] rounded-xl text-[#F0EFE9]">
                      <SelectGroup>
                        {selectedIndustry?.subIndustries.map((sub) => (
                          <SelectItem key={sub} value={sub} className="focus:bg-[rgba(201,168,76,0.15)] focus:text-[#F0EFE9] cursor-pointer rounded-lg m-1">
                            {sub}
                          </SelectItem>
                        ))}
                      </SelectGroup>
                    </SelectContent>
                  </Select>
                  {errors.subIndustry && (
                    <p className="text-sm text-[#F87171] font-medium mt-1">{errors.subIndustry.message}</p>
                  )}
                </div>
              )}

              <div className="space-y-2">
                <Label htmlFor="skills" className="text-label-caps text-[#7A7A8C] mb-2 block">Core Skills</Label>
                <Input
                  id="skills"
                  placeholder="e.g., JavaScript, Product Management, UI Design"
                  className="w-full bg-[#1A1A26] border border-[rgba(255,255,255,0.07)] rounded-xl px-4 h-12 text-[#F0EFE9] focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] transition-all outline-none placeholder:text-[#7A7A8C]"
                  {...register("skills")}
                />
                <p className="text-[0.75rem] text-[#7A7A8C] mt-1 pt-1 italic">Separate skills with commas</p>
                {errors.skills && (
                  <p className="text-sm text-[#F87171] font-medium mt-1">{errors.skills.message}</p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="bio" className="text-label-caps text-[#7A7A8C] mb-2 block">Professional Bio</Label>
                <Textarea
                  id="bio"
                  placeholder="Briefly describe your career goals and achievements..."
                  className="w-full min-h-[120px] bg-[#1A1A26] border border-[rgba(255,255,255,0.07)] rounded-xl p-4 text-[#F0EFE9] focus:border-[#C9A84C] focus:ring-1 focus:ring-[#C9A84C] transition-all outline-none resize-none placeholder:text-[#7A7A8C]"
                  {...register("bio")}
                />
                {errors.bio && (
                  <p className="text-sm text-[#F87171] font-medium mt-1">{errors.bio.message}</p>
                )}
              </div>

              <GoldButton 
                type="submit" 
                className="w-full mt-4" 
                disabled={updateLoading}
              >
                {updateLoading ? (
                  <div className="flex items-center gap-2">
                    <Loader2 className="h-5 w-5 animate-spin border-[#09090E]" />
                    <span>Configuring Workspace...</span>
                  </div>
                ) : (
                  "Continue to Dashboard"
                )}
              </GoldButton>
            </form>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default OnboardingForm;
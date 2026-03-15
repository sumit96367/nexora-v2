"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Loader2, Sparkles, Briefcase, GraduationCap } from "lucide-react";
import { toast } from "sonner";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import useFetch from "@/hooks/use-fetch";
import { onboardingSchema } from "@/app/lib/schema";
import { updateUser } from "@/actions/user";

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
    formState: { errors },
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
  }, [updateResult, updateLoading]);

  const watchIndustry = watch("industry");

  return (
    <div className="flex items-center justify-center bg-background min-h-[calc(100-5rem)] py-20 relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_20%,rgba(16,185,129,0.1),transparent_50%)]" />
      
      <Card className="w-full max-w-2xl mx-4 bg-card/50 backdrop-blur-xl border-border/50 shadow-2xl rounded-[40px] overflow-hidden relative z-10">
        <CardHeader className="p-10 pb-6 text-center">
          <div className="mx-auto w-16 h-16 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 shadow-inner">
            <Sparkles className="h-8 w-8 text-emerald-500" />
          </div>
          <CardTitle className="gradient-title text-4xl mb-4">
            Welcome to nexora
          </CardTitle>
          <CardDescription className="text-lg text-slate-400">
            Let&apos;s personalize your experience. Your journey to your dream career starts here.
          </CardDescription>
        </CardHeader>

        <CardContent className="p-10 pt-0">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-3">
                <Label htmlFor="industry" className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                  <Briefcase className="w-4 h-4 text-emerald-500" /> Industry
                </Label>
                <Select
                  onValueChange={(value) => {
                    setValue("industry", value);
                    setSelectedIndustry(
                      industries.find((ind) => ind.id === value)
                    );
                    setValue("subIndustry", "");
                  }}
                >
                  <SelectTrigger id="industry" className="h-12 bg-slate-900/50 border-white/5 rounded-xl focus:ring-emerald-500/50">
                    <SelectValue placeholder="Select an industry" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-white/10 rounded-xl">
                    <SelectGroup>
                      {industries.map((ind) => (
                        <SelectItem key={ind.id} value={ind.id} className="focus:bg-emerald-500 focus:text-white rounded-lg m-1">
                          {ind.name}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors.industry && (
                  <p className="text-sm text-rose-500 font-medium">{errors.industry.message}</p>
                )}
              </div>

              <div className="space-y-3">
                <Label htmlFor="experience" className="text-sm font-bold uppercase tracking-wider text-slate-400 flex items-center gap-2">
                   <GraduationCap className="w-4 h-4 text-emerald-500" /> Experience (Years)
                </Label>
                <Input
                  id="experience"
                  type="number"
                  min="0"
                  max="50"
                  placeholder="e.g., 5"
                  className="h-12 bg-slate-900/50 border-white/5 rounded-xl focus:ring-emerald-500/50"
                  {...register("experience")}
                />
                {errors.experience && (
                  <p className="text-sm text-rose-500 font-medium">{errors.experience.message}</p>
                )}
              </div>
            </div>

            {watchIndustry && (
              <div className="space-y-3 animate-in fade-in slide-in-from-top-4 duration-500">
                <Label htmlFor="subIndustry" className="text-sm font-bold uppercase tracking-wider text-slate-400">Specialization</Label>
                <Select
                  onValueChange={(value) => setValue("subIndustry", value)}
                >
                  <SelectTrigger id="subIndustry" className="h-12 bg-slate-900/50 border-white/5 rounded-xl">
                    <SelectValue placeholder="What is your focus area?" />
                  </SelectTrigger>
                  <SelectContent className="bg-slate-900 border-white/10 rounded-xl">
                    <SelectGroup>
                      {selectedIndustry?.subIndustries.map((sub) => (
                        <SelectItem key={sub} value={sub} className="focus:bg-emerald-500 focus:text-white rounded-lg m-1">
                          {sub}
                        </SelectItem>
                      ))}
                    </SelectGroup>
                  </SelectContent>
                </Select>
                {errors.subIndustry && (
                  <p className="text-sm text-rose-500 font-medium">{errors.subIndustry.message}</p>
                )}
              </div>
            )}

            <div className="space-y-3">
              <Label htmlFor="skills" className="text-sm font-bold uppercase tracking-wider text-slate-400">Core Skills</Label>
              <Input
                id="skills"
                placeholder="e.g., Python, UI Design, Marketing Strategy"
                className="h-12 bg-slate-900/50 border-white/5 rounded-xl focus:ring-emerald-500/50"
                {...register("skills")}
              />
              <p className="text-xs text-slate-500 italic">Separate skills with commas</p>
              {errors.skills && (
                <p className="text-sm text-rose-500 font-medium">{errors.skills.message}</p>
              )}
            </div>

            <div className="space-y-3">
              <Label htmlFor="bio" className="text-sm font-bold uppercase tracking-wider text-slate-400">Professional Bio</Label>
              <Textarea
                id="bio"
                placeholder="Briefly describe your career goals and achievements..."
                className="min-h-[120px] bg-slate-900/50 border-white/5 rounded-2xl p-4 focus:ring-emerald-500/50 resize-none"
                {...register("bio")}
              />
              {errors.bio && (
                <p className="text-sm text-rose-500 font-medium">{errors.bio.message}</p>
              )}
            </div>

            <Button 
              type="submit" 
              className="w-full h-14 rounded-2xl font-bold text-lg bg-emerald-600 hover:bg-emerald-500 text-white shadow-xl shadow-emerald-600/20 transition-all active:scale-[0.98]" 
              disabled={updateLoading}
            >
              {updateLoading ? (
                <div className="flex items-center gap-3">
                  <Loader2 className="h-5 w-5 animate-spin" />
                  <span>Preparing Your Journey...</span>
                </div>
              ) : (
                "Finish Setup & Explore"
              )}
            </Button>
          </form>
        </CardContent>
      </Card>
    </div>
  );
};

export default OnboardingForm;
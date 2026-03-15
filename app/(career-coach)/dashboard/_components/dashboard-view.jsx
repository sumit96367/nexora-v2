"use client";

import React from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";
import {
  BriefcaseIcon,
  LineChart,
  TrendingUp,
  TrendingDown,
  Brain,
  Calendar,
} from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import { SectionHeading } from "@/components/ui/section-heading";
import { GlassCard } from "@/components/ui/glass-card";
import { GoldBadge } from "@/components/ui/gold-badge";

const DashboardView = ({ insights }) => {
  if (!insights) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
        <h2 className="font-display text-4xl font-bold text-[#F0EFE9] mb-4">No Industry Data Found</h2>
        <p className="text-[#7A7A8C] mb-8 max-w-md">
          Please ensure your profile is complete with your target industry to see market insights.
        </p>
      </div>
    );
  }

  // Transform salary data for the chart
  const salaryData = insights.salaryRanges.map((range) => ({
    name: range.role,
    min: range.min / 1000,
    max: range.max / 1000,
    median: range.median / 1000,
  }));

  const getDemandLevelValue = (level) => {
    switch (level.toLowerCase()) {
      case "high": return 90;
      case "medium": return 60;
      case "low": return 30;
      default: return 50;
    }
  };

  const getMarketOutlookInfo = (outlook) => {
    switch (outlook.toLowerCase()) {
      case "positive":
        return { icon: TrendingUp, color: "text-[#4ADE80]", bg: "bg-[#4ADE80]/10" };
      case "neutral":
        return { icon: LineChart, color: "text-[#FBBF24]", bg: "bg-[#FBBF24]/10" };
      case "negative":
        return { icon: TrendingDown, color: "text-[#F87171]", bg: "bg-[#F87171]/10" };
      default:
        return { icon: LineChart, color: "text-[#7A7A8C]", bg: "bg-[#7A7A8C]/10" };
    }
  };

  const outlook = getMarketOutlookInfo(insights.marketOutlook);
  const OutlookIcon = outlook.icon;

  const lastUpdatedDate = format(new Date(insights.lastUpdated), "dd MMM, yyyy");
  const nextUpdateDistance = formatDistanceToNow(new Date(insights.nextUpdate), { addSuffix: true });

  return (
    <div className="space-y-10 py-8 relative">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <SectionHeading 
          badge="MARKET INTELLIGENCE" 
          title="Industry Insights" 
          subtitle="Real-time market trends and career data for your industry." 
          center={false} 
        />
        <div className="flex items-center gap-2 bg-[rgba(255,255,255,0.02)] border border-[rgba(255,255,255,0.06)] px-4 py-2 rounded-full">
          <Calendar className="h-4 w-4 text-[#C9A84C]" />
          <span className="text-sm font-medium text-[#7A7A8C] italic">Updated: {lastUpdatedDate}</span>
        </div>
      </div>

      {/* Market Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <GlassCard className="p-6">
          <div className="flex flex-row items-center justify-between pb-4 border-b border-[rgba(255,255,255,0.06)]">
            <h3 className="text-label-caps text-[#7A7A8C]">Market Outlook</h3>
            <div className={`p-2 rounded-xl ${outlook.bg}`}>
              <OutlookIcon className={`h-4 w-4 ${outlook.color}`} />
            </div>
          </div>
          <div className="pt-6">
            <div className="font-display text-3xl font-bold text-[#F0EFE9]">{insights.marketOutlook}</div>
            <p className="text-sm text-[#7A7A8C] mt-2 italic flex items-center gap-1">
              Next update {nextUpdateDistance}
            </p>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex flex-row items-center justify-between pb-4 border-b border-[rgba(255,255,255,0.06)]">
            <h3 className="text-label-caps text-[#7A7A8C]">Industry Growth</h3>
            <div className="p-2 rounded-xl bg-[rgba(201,168,76,0.1)]">
              <TrendingUp className="h-4 w-4 text-[#C9A84C]" />
            </div>
          </div>
          <div className="pt-6">
            <div className="font-display text-3xl font-bold text-[#F0EFE9]">
              {insights.growthRate.toFixed(1)}%
            </div>
            <div className="w-full h-1.5 bg-[rgba(255,255,255,0.05)] rounded-full mt-4 overflow-hidden">
               <div className="h-full bg-gradient-to-r from-[#C9A84C] to-[#E8C96A]" style={{ width: `${Math.min(100, Math.max(0, insights.growthRate * 2))}%` }} />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex flex-row items-center justify-between pb-4 border-b border-[rgba(255,255,255,0.06)]">
            <h3 className="text-label-caps text-[#7A7A8C]">Demand Level</h3>
            <div className="p-2 rounded-xl bg-[rgba(201,168,76,0.1)]">
              <BriefcaseIcon className="h-4 w-4 text-[#C9A84C]" />
            </div>
          </div>
          <div className="pt-6">
            <div className="font-display text-3xl font-bold text-[#F0EFE9] capitalize">{insights.demandLevel}</div>
            <div className="w-full h-1.5 bg-[rgba(255,255,255,0.05)] rounded-full mt-4 overflow-hidden">
               <div className="h-full bg-gradient-to-r from-[#C9A84C] to-[#E8C96A]" style={{ width: `${getDemandLevelValue(insights.demandLevel)}%` }} />
            </div>
          </div>
        </GlassCard>

        <GlassCard className="p-6">
          <div className="flex flex-row items-center justify-between pb-4 border-b border-[rgba(255,255,255,0.06)]">
            <h3 className="text-label-caps text-[#7A7A8C]">Top Skills</h3>
            <div className="p-2 rounded-xl bg-[rgba(201,168,76,0.1)]">
              <Brain className="h-4 w-4 text-[#C9A84C]" />
            </div>
          </div>
          <div className="pt-6 flex flex-wrap gap-2">
            {insights.topSkills.slice(0, 3).map((skill) => (
              <span key={skill} className="px-3 py-1 text-xs font-semibold rounded-full border border-[rgba(201,168,76,0.25)] text-[#F0EFE9] bg-[rgba(255,255,255,0.02)]">
                {skill}
              </span>
            ))}
            {insights.topSkills.length > 3 && (
              <span className="px-3 py-1 text-xs text-[#7A7A8C] border border-[rgba(255,255,255,0.06)] rounded-full">
                +{insights.topSkills.length - 3}
              </span>
            )}
          </div>
        </GlassCard>
      </div>

      {/* Salary Ranges Chart */}
      <GlassCard className="p-8 pb-4">
        <div className="mb-8 border-b border-[rgba(255,255,255,0.06)] pb-6">
          <h3 className="font-display text-2xl font-bold text-[#F0EFE9] mb-2">Salary Ranges by Role</h3>
          <p className="text-sm text-[#7A7A8C]">
            Displaying minimum, median, and maximum salaries in thousands of USD
          </p>
        </div>
        
        <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={salaryData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
              <XAxis 
                dataKey="name" 
                stroke="#7A7A8C" 
                fontSize={12} 
                tickLine={false} 
                axisLine={false}
                padding={{ left: 50, right: 50 }}
              />
              <YAxis 
                 stroke="#7A7A8C" 
                 fontSize={12} 
                 tickLine={false} 
                 axisLine={false}
                 tickFormatter={(value) => `$${value}k`}
              />
              <Tooltip
                cursor={{ fill: 'rgba(255,255,255,0.02)' }}
                content={({ active, payload, label }) => {
                  if (active && payload && payload.length) {
                    return (
                      <div className="bg-[#1A1A26] border border-[rgba(255,255,255,0.06)] rounded-xl p-4 shadow-2xl">
                        <p className="font-semibold text-[#F0EFE9] mb-3">{label}</p>
                        <div className="space-y-2">
                          {payload.map((item) => (
                            <div key={item.name} className="flex items-center justify-between gap-6">
                              <span className="text-sm text-[#7A7A8C]">{item.name}:</span>
                              <span className="text-sm font-bold text-[#C9A84C]">${item.value}K</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    );
                  }
                  return null;
                }}
              />
              <Bar dataKey="min" fill="rgba(201,168,76,0.2)" name="Min Salary" radius={[8, 8, 0, 0]} />
              <Bar dataKey="median" fill="rgba(201,168,76,0.6)" name="Median Salary" radius={[8, 8, 0, 0]} />
              <Bar dataKey="max" fill="rgba(201,168,76,1)" name="Max Salary" radius={[8, 8, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </GlassCard>

      {/* Industry Trends & Recommended Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <GlassCard className="p-8">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[rgba(255,255,255,0.06)]">
            <TrendingUp className="h-6 w-6 text-[#C9A84C]" />
            <h3 className="font-display text-2xl font-bold text-[#F0EFE9]">Key Trends</h3>
          </div>
          <ul className="space-y-4">
            {insights.keyTrends.map((trend, index) => (
              <li key={index} className="flex items-start gap-4 group p-3 rounded-xl hover:bg-[rgba(201,168,76,0.03)] transition-colors border-l border-transparent hover:border-[#C9A84C]">
                <div className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[rgba(201,168,76,0.6)] group-hover:bg-[#C9A84C] transition-colors" />
                <span className="text-[#C8C7C0] text-sm leading-relaxed">{trend}</span>
              </li>
            ))}
          </ul>
        </GlassCard>

        <GlassCard className="p-8">
          <div className="flex items-center gap-3 mb-6 pb-4 border-b border-[rgba(255,255,255,0.06)]">
            <Brain className="h-6 w-6 text-[#C9A84C]" />
            <h3 className="font-display text-2xl font-bold text-[#F0EFE9]">Future-Proof Skills</h3>
          </div>
          <div className="flex flex-wrap gap-2 mb-8">
            {insights.recommendedSkills.map((skill) => (
              <GoldBadge key={skill}>{skill}</GoldBadge>
            ))}
          </div>
          <div className="p-6 bg-[rgba(255,255,255,0.01)] rounded-2xl border border-[rgba(255,255,255,0.04)]">
            <p className="font-display italic text-[#7A7A8C] text-sm leading-relaxed">
              &ldquo;The most successful professionals today aren&apos;t just those with the best technical skills, but those who can adapt to new industry trends faster than anyone else.&rdquo;
            </p>
          </div>
        </GlassCard>
      </div>
    </div>
  );
};

export default DashboardView;
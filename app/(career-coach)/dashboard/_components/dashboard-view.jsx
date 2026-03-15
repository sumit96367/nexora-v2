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
  Cell,
} from "recharts";
import {
  BriefcaseIcon,
  LineChart,
  TrendingUp,
  TrendingDown,
  Brain,
  Calendar,
  Sparkles,
} from "lucide-react";
import { format, formatDistanceToNow } from "date-fns";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const DashboardView = ({ insights }) => {
  if (!insights) {
    return (
       <div className="flex flex-col items-center justify-center py-20 text-center">
         <h2 className="text-2xl font-bold text-white mb-4">No Industry Data Found</h2>
         <p className="text-slate-400 mb-8 max-w-md">Please ensure your profile is complete with your target industry to see market insights.</p>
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
        return { icon: TrendingUp, color: "text-emerald-500", bg: "bg-emerald-500/10" };
      case "neutral":
        return { icon: LineChart, color: "text-amber-500", bg: "bg-amber-500/10" };
      case "negative":
        return { icon: TrendingDown, color: "text-rose-500", bg: "bg-rose-500/10" };
      default:
        return { icon: LineChart, color: "text-slate-500", bg: "bg-slate-500/10" };
    }
  };

  const outlook = getMarketOutlookInfo(insights.marketOutlook);
  const OutlookIcon = outlook.icon;

  const lastUpdatedDate = format(new Date(insights.lastUpdated), "dd MMM, yyyy");
  const nextUpdateDistance = formatDistanceToNow(new Date(insights.nextUpdate), { addSuffix: true });

  return (
    <div className="space-y-8 py-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-white flex items-center gap-3">
            Industry Insights <Sparkles className="h-6 w-6 text-emerald-500" />
          </h1>
          <p className="text-muted-foreground mt-1">
            Real-time market trends and career data for your industry.
          </p>
        </div>
        <div className="flex items-center gap-2 bg-slate-800/50 backdrop-blur-sm border border-white/5 px-4 py-2 rounded-2xl shadow-sm">
          <Calendar className="h-4 w-4 text-emerald-400" />
          <span className="text-sm font-medium text-slate-300">Updated: {lastUpdatedDate}</span>
        </div>
      </div>

      {/* Market Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="bg-card/50 border-border/50 hover:border-emerald-500/30 transition-all rounded-3xl overflow-hidden shadow-sm hover:shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Market Outlook
            </CardTitle>
            <div className={`p-2 rounded-xl ${outlook.bg}`}>
              <OutlookIcon className={`h-5 w-5 ${outlook.color}`} />
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="text-3xl font-black text-white">{insights.marketOutlook}</div>
            <p className="text-xs text-muted-foreground mt-2 flex items-center gap-1">
              Next update {nextUpdateDistance}
            </p>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50 hover:border-emerald-500/30 transition-all rounded-3xl overflow-hidden shadow-sm hover:shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">
              Industry Growth
            </CardTitle>
            <div className="p-2 rounded-xl bg-emerald-500/10">
              <TrendingUp className="h-5 w-5 text-emerald-500" />
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="text-3xl font-black text-white">
              {insights.growthRate.toFixed(1)}%
            </div>
            <Progress value={insights.growthRate} className="mt-4 h-2 bg-emerald-500/10" indicatorClassName="bg-emerald-500" />
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50 hover:border-emerald-500/30 transition-all rounded-3xl overflow-hidden shadow-sm hover:shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Demand Level</CardTitle>
            <div className="p-2 rounded-xl bg-teal-500/10">
              <BriefcaseIcon className="h-5 w-5 text-teal-500" />
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="text-3xl font-black text-white">{insights.demandLevel}</div>
            <Progress value={getDemandLevelValue(insights.demandLevel)} className="mt-4 h-2 bg-teal-500/10" indicatorClassName="bg-teal-500" />
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50 hover:border-emerald-500/30 transition-all rounded-3xl overflow-hidden shadow-sm hover:shadow-xl">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Top Skills</CardTitle>
            <div className="p-2 rounded-xl bg-sky-500/10">
              <Brain className="h-5 w-5 text-sky-500" />
            </div>
          </CardHeader>
          <CardContent className="pt-4">
            <div className="flex flex-wrap gap-2">
              {insights.topSkills.slice(0, 3).map((skill) => (
                <Badge key={skill} variant="secondary" className="bg-slate-800 text-slate-200 border-none px-3 py-1 rounded-lg">
                  {skill}
                </Badge>
              ))}
              {insights.topSkills.length > 3 && (
                <Badge variant="outline" className="text-xs">+ {insights.topSkills.length - 3} more</Badge>
              )}
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Salary Ranges Chart */}
      <Card className="bg-card/50 border-border/50 rounded-[40px] overflow-hidden shadow-2xl">
        <CardHeader className="p-8 pb-0">
          <CardTitle className="text-2xl font-bold text-white">Salary Ranges by Role</CardTitle>
          <CardDescription className="text-slate-400">
            Displaying minimum, median, and maximum salaries in thousands of USD
          </CardDescription>
        </CardHeader>
        <CardContent className="p-8">
          <div className="h-[400px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={salaryData} margin={{ top: 20, right: 30, left: 20, bottom: 20 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis 
                  dataKey="name" 
                  stroke="#94a3b8" 
                  fontSize={12} 
                  tickLine={false} 
                  axisLine={false}
                  padding={{ left: 50, right: 50 }}
                />
                <YAxis 
                   stroke="#94a3b8" 
                   fontSize={12} 
                   tickLine={false} 
                   axisLine={false}
                   tickFormatter={(value) => `$${value}k`}
                />
                <Tooltip
                  cursor={{ fill: '#ffffff05' }}
                  content={({ active, payload, label }) => {
                    if (active && payload && payload.length) {
                      return (
                        <div className="bg-slate-900/90 backdrop-blur-xl border border-white/10 rounded-2xl p-4 shadow-2xl">
                          <p className="font-bold text-white mb-2">{label}</p>
                          <div className="space-y-1">
                            {payload.map((item) => (
                              <div key={item.name} className="flex items-center justify-between gap-6">
                                <span className="text-sm text-slate-400">{item.name}:</span>
                                <span className="text-sm font-bold text-emerald-400">${item.value}K</span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    }
                    return null;
                  }}
                />
                <Bar dataKey="min" fill="rgba(16, 185, 129, 0.3)" name="Min Salary" radius={[10, 10, 0, 0]} />
                <Bar dataKey="median" fill="rgba(16, 185, 129, 0.7)" name="Median Salary" radius={[10, 10, 0, 0]} />
                <Bar dataKey="max" fill="rgba(20, 184, 166, 1)" name="Max Salary" radius={[10, 10, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>

      {/* Industry Trends & Recommended Skills */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <Card className="bg-card/50 border-border/50 rounded-[40px] shadow-xl overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <CardTitle className="text-2xl font-bold flex items-center gap-2">
              <TrendingUp className="h-6 w-6 text-emerald-500" /> Key Trends
            </CardTitle>
            <CardDescription>Current trends shaping your industry</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <ul className="space-y-6">
              {insights.keyTrends.map((trend, index) => (
                <li key={index} className="flex items-start space-x-4 group">
                  <div className="mt-1.5 h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] group-hover:scale-125 transition-transform" />
                  <span className="text-slate-300 leading-relaxed group-hover:text-white transition-colors">{trend}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card className="bg-card/50 border-border/50 rounded-[40px] shadow-xl overflow-hidden">
          <CardHeader className="p-8 pb-4">
            <CardTitle className="text-2xl font-bold flex items-center gap-2">
              <Brain className="h-6 w-6 text-teal-500" /> Future-Proof Skills
            </CardTitle>
            <CardDescription>Skills considered highly valuable for growth</CardDescription>
          </CardHeader>
          <CardContent className="p-8">
            <div className="flex flex-wrap gap-3">
              {insights.recommendedSkills.map((skill) => (
                <Badge key={skill} variant="outline" className="px-4 py-2 rounded-xl text-md border-teal-500/20 bg-teal-500/5 text-teal-400 hover:bg-teal-500 hover:text-white transition-all cursor-default">
                  {skill}
                </Badge>
              ))}
            </div>
            <div className="mt-12 p-6 bg-slate-900/50 rounded-3xl border border-white/5 italic text-slate-400 text-sm">
              &quot;The most successful professionals today aren&apos;t just those with the best technical skills, but those who can adapt to new industry trends faster than anyone else.&quot;
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DashboardView;
"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import axios from "axios";
import Step3Report from "../../interview/_components/step3-report";

export default function InterviewReportPage() {
  const params = useParams();
  const router = useRouter();
  const [report, setReport] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const loadReport = async () => {
      try {
        const result = await axios.get(`/api/interview/report/${params.id}`);
        setReport(result.data);
      } catch (error) {
        console.error(error);
        router.push("/history");
      } finally {
        setLoading(false);
      }
    };

    if (params?.id) {
      void loadReport();
    }
  }, [params, router]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#09090E]">
        <div className="flex flex-col items-center gap-6">
           <div className="w-12 h-12 border-2 border-[rgba(201,168,76,0.3)] border-t-[#C9A84C] rounded-full animate-spin" />
           <p className="text-label-caps text-[#7A7A8C]">Loading report...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#09090E] pt-28 pb-10 relative">
      <Step3Report report={report} />
    </div>
  );
}

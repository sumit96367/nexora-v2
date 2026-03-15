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
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-500 text-lg">Loading report...</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background pt-28 pb-10 relative">
      <div className="grid-background" />
      <Step3Report report={report} />
    </div>
  );
}


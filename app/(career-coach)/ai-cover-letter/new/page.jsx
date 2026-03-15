import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import CoverLetterGenerator from "../_components/cover-letter-generator";
import { SectionHeading } from "@/components/ui/section-heading";
import { OutlineButton } from "@/components/ui/outline-button";

export default function NewCoverLetterPage() {
  return (
    <div className="py-6">
      <div className="flex flex-col space-y-8 mb-10">
        <Link href="/ai-cover-letter" className="w-fit">
          <button className="flex items-center gap-2 text-sm text-[#7A7A8C] hover:text-[#C9A84C] transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Vault
          </button>
        </Link>

        <SectionHeading 
           title="Create Cover Letter" 
           subtitle="Generate a tailored, high-impact cover letter using AI"
           center={false}
        />
      </div>

      <CoverLetterGenerator />
    </div>
  );
}
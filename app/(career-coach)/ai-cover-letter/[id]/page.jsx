import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getCoverLetter } from "@/actions/cover-letter";
import CoverLetterPreview from "../_components/cover-letter-preview";

export default async function EditCoverLetterPage({ params }) {
  const { id } = await params;
  const coverLetter = await getCoverLetter(id);

  return (
    <div className="py-6">
      <div className="flex flex-col space-y-6 mb-10">
        <Link href="/ai-cover-letter" className="w-fit">
           <button className="flex items-center gap-2 text-sm text-[#7A7A8C] hover:text-[#C9A84C] transition-colors">
            <ArrowLeft className="h-4 w-4" />
            Back to Cover Letters
          </button>
        </Link>

        <div>
           <h1 className="font-display text-4xl md:text-5xl font-bold text-[#F0EFE9] tracking-tight">
             {coverLetter?.jobTitle} 
             <span className="text-[#C8C7C0] italic font-normal text-3xl md:text-4xl block mt-2"> at {coverLetter?.companyName}</span>
           </h1>
        </div>
      </div>

      <CoverLetterPreview content={coverLetter?.content} />
    </div>
  );
}
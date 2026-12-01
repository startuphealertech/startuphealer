"use client";

import { FaDownload } from "react-icons/fa";

// Opens the browser print dialog — choose "Save as PDF" to download.
export default function PrintButton({ className = "btn btn-outline" }: { className?: string }) {
  return (
    <button type="button" onClick={() => window.print()} className={className}>
      <FaDownload aria-hidden /> Download / Save as PDF
    </button>
  );
}

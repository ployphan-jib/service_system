"use client";

import { Printer } from "lucide-react";

export default function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="no-print print:hidden inline-flex items-center gap-1.5 text-sm font-medium px-3.5 py-1.5 rounded-xl border border-line bg-card hover:border-accent hover:text-accent transition cursor-pointer mt-3"
    >
      <Printer size={15} className="text-accent" />
      พิมพ์หน้านี้
    </button>
  );
}

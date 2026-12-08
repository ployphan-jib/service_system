import Link from "next/link";
import { BookOpenCheck } from "lucide-react";
import { SITE, type ServiceMeta, type SearchItem } from "@/lib/content";
import ThemeToggle from "./ThemeToggle";
import Search from "./Search";
import MobileNav from "./MobileNav";

export default function Header({ index, services }: { index: SearchItem[]; services: ServiceMeta[] }) {
  return (
    <header className="sticky top-0 z-40 bg-[#0284c7] dark:bg-[#0c3559] text-white border-b-4 border-gold shadow-sm">
      <div className="max-w-[1400px] mx-auto flex items-center gap-3 px-4 h-16">
        <MobileNav services={services} />
        <Link href="/" className="flex items-center gap-2.5 shrink-0">
          <span className="grid place-items-center w-9 h-9 rounded-lg bg-gold text-slate-900 shadow-xs">
            <BookOpenCheck size={20} />
          </span>
          <span className="hidden md:block leading-tight">
            <span className="block font-bold text-[15px] text-white">{SITE.name}</span>
            <span className="block text-xs text-sky-100">{SITE.org}</span>
          </span>
        </Link>
        <div className="flex-1 min-w-0 flex justify-center">
          <Search index={index} />
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}

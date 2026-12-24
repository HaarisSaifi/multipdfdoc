"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  FileText,
  Layers,
  Scissors,
  Minimize2,
  Image as ImageIcon,
  RotateCw,
  ShieldCheck,
  Search,
  Sparkles,
  ArrowRight,
  Menu,
  X,
  Lock,
  Receipt,
  Calculator,
  Key,
  Hash,
  GraduationCap,
  BookOpen,
  PenLine,
} from "lucide-react";

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isNavigating, setIsNavigating] = useState(false);
  const searchDialog = useRef<HTMLDialogElement>(null);
  const searchInput = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!searchOpen) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    searchDialog.current?.showModal();
    searchInput.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
      previousFocus?.focus();
    };
  }, [searchOpen]);

  // Clear transition indicator on route change
  useEffect(() => {
    setIsNavigating(false);
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Global keyboard shortcut: Ctrl+K / Cmd+K to open search, Escape to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setSearchOpen((prev) => !prev);
      }
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const handleLinkClick = (href: string) => {
    if (pathname !== href) {
      setIsNavigating(true);
    }
  };

  const mainTools = [
    { name: "Merge", href: "/pdf/merge", icon: Layers, color: "text-violet-600", hoverBg: "hover:bg-violet-50 hover:text-violet-700" },
    { name: "Split", href: "/pdf/split", icon: Scissors, color: "text-rose-600", hoverBg: "hover:bg-rose-50 hover:text-rose-700" },
    { name: "Compress", href: "/pdf/compress", icon: Minimize2, color: "text-sky-600", hoverBg: "hover:bg-sky-50 hover:text-sky-700" },
    { name: "Sign PDF", href: "/pdf/sign", icon: PenLine, color: "text-emerald-600", hoverBg: "hover:bg-emerald-50 hover:text-emerald-700" },
    { name: "OCR", href: "/pdf/to-text", icon: Sparkles, color: "text-amber-600", hoverBg: "hover:bg-amber-50 hover:text-amber-700" },
    { name: "Invoice", href: "/invoice", icon: FileText, color: "text-indigo-600", hoverBg: "hover:bg-indigo-50 hover:text-indigo-700" },
    { name: "Guides", href: "/blog", icon: BookOpen, color: "text-rose-600", hoverBg: "hover:bg-rose-50 hover:text-rose-700" },
  ];

  const searchable = [
    { title: "Compliance & Technical Guides", desc: "KYC watermarks, visa photos, upload limits, invoices, tax dates and GPA", href: "/blog", badge: "BLOG" },
    { title: "PDF & Image to Text OCR", desc: "Copy PDF text and recognize printed English scans locally", href: "/pdf/to-text", badge: "LOCAL OCR" },
    { title: "Sign PDF Without Uploading", desc: "Draw, type or upload a signature and add the date", href: "/pdf/sign", badge: "NEW" },
    { title: "Redact PDF Permanently", desc: "Black out SSN, Aadhaar, bank details and hidden text", href: "/pdf/redact", badge: "NEW" },
    { title: "Flatten PDF & Remove Metadata", desc: "Lock form fields and strip author, dates, EXIF and GPS data", href: "/pdf/flatten", badge: "NEW" },
    { title: "Add Watermark to PDF or ID Copy", desc: "FOR KYC ONLY, CONFIDENTIAL, DRAFT or your own text", href: "/pdf/watermark", badge: "NEW" },
    { title: "PDF to Grayscale or Black and White", desc: "1-bit 300 DPI scans for court filing and printing", href: "/pdf/grayscale", badge: "NEW" },
    { title: "Freelance Rate & 1099 Tax Calculator", desc: "Self-employment tax, quarterly payments and hourly rate", href: "/calc/freelance-tax", badge: "2027" },
    { title: "Merge PDF Files", desc: "Combine multiple PDFs into one document locally", href: "/pdf/merge", badge: "POPULAR" },
    { title: "Split PDF Pages", desc: "Extract specific page spans or single chapters", href: "/pdf/split", badge: "FAST" },
    { title: "Compress PDF to 200KB / 100KB", desc: "Reduce file size for government and job portals", href: "/pdf/compress", badge: "TARGET" },
    { title: "College Application PDF Binder", desc: "Bundle resume, essays and scans into one PDF under 2MB", href: "/pdf/college-application-binder", badge: "STUDENT" },
    { title: "Photo & Signature Resizer (20KB / 50KB)", desc: "Crop and compress exam, visa and job portal photos", href: "/image/portal-resizer", badge: "PORTAL" },
    { title: "PDF Invoice Generator (No Watermark)", desc: "Create and download a PDF invoice without signup", href: "/invoice", badge: "FREE" },
    { title: "Expense Voucher & Record Log", desc: "Contemporaneous expense vouchers & recordkeeping logs for tax & reimbursement", href: "/receipt", badge: "EXPENSE" },
    { title: "Convert PDF to Images", desc: "High-resolution 300 DPI canvas image exporter", href: "/pdf/to-image", badge: "300 DPI" },
    { title: "Images to PDF Compiler", desc: "Batch photos and receipts into a single PDF", href: "/pdf/from-image", badge: "BATCH" },
    { title: "Rotate & Organize PDF", desc: "Rotate pages 90°/180° and reorder sequences", href: "/pdf/organize", badge: "VISUAL" },
    { title: "Protect PDF (Password Lock)", desc: "Client-side AES encryption for confidential documents", href: "/pdf/protect", badge: "AES" },
    { title: "Unlock PDF Password", desc: "Locally remove passwords from secured PDFs", href: "/pdf/unlock", badge: "DECRYPT" },
    { title: "Add Page Numbers to PDF", desc: "Add header/footer pagination and skip cover pages", href: "/pdf/page-numbers", badge: "PAGINATE" },
    { title: "Final Exam Grade Target Calculator", desc: "Panic vs Chill simulator for required final exam score", href: "/calc/final-grade", badge: "STUDENT" },
    { title: "Weighted, Unweighted & Preliminary GPA Calculator", desc: "Convert AP/IB credits or calculate GPA from completed semesters", href: "/calc/gpa", badge: "COLLEGE" },
    { title: "Words to Pages & Speech Timer", desc: "Estimated page count and speech duration", href: "/calc/words-to-pages", badge: "PAGES" },
  ];

  const filtered = searchQuery.trim() === ""
    ? searchable
    : searchable.filter(item =>
        item.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        item.desc.toLowerCase().includes(searchQuery.toLowerCase())
      );

  return (
    <>
      {/* Instant 0ms Visual Route Transition Progress Bar */}
      {isNavigating && (
        <div className="fixed top-0 left-0 right-0 h-1 z-[9999] pointer-events-none overflow-hidden bg-violet-100/60">
          <div className="h-full bg-gradient-to-r from-violet-600 via-sky-500 to-emerald-500 animate-[pulse_0.8s_ease-in-out_infinite] w-full" />
        </div>
      )}

      <header className="sticky top-3.5 z-50 px-3 sm:px-6 w-full max-w-[1520px] mx-auto transition-all">
        <a href="#main-content" className="skip-link">Skip to main content</a>
        {/* Sleek, Wide Floating Claymorphic Capsule Navbar */}
        <div className="rounded-full bg-white/95 backdrop-blur-2xl border border-white/90 shadow-clay-nav px-3.5 sm:px-6 h-14 sm:h-16 flex items-center justify-between gap-2 lg:gap-4 transition-all">

          {/* Brand Identity - Single Line Compact Layout */}
          <Link
            href="/"
            prefetch={false}
            onMouseEnter={() => router.prefetch("/")}
            onClick={() => handleLinkClick("/")}
            className="flex items-center gap-2.5 group flex-shrink-0"
          >
            <div className="w-8 h-8 sm:w-9 sm:h-9 rounded-xl bg-gradient-to-tr from-violet-600 to-indigo-500 p-0.5 shadow-clay-pill flex items-center justify-center text-white group-hover:scale-105 transition-transform flex-shrink-0">
              <FileText className="w-4 h-4 sm:w-4.5 sm:h-4.5" />
            </div>
            <div className="flex items-center gap-2 whitespace-nowrap">
              <span className="font-display font-extrabold text-base sm:text-lg tracking-tight text-slate-900">
                MultiPDF <span className="text-violet-600">Doc</span>
              </span>
              <span className="hidden min-[1366px]:inline-flex items-center gap-1 text-[10px] px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-bold border border-emerald-200/80 shadow-sm">
                <ShieldCheck className="w-3 h-3 text-emerald-600" />
                Local Core Tools
              </span>
            </div>
          </Link>

          {/* Desktop Navigation Tools Strip - Single Line (whitespace-nowrap) */}
          <nav className="hidden lg:flex min-w-0 flex-1 items-center gap-1 p-1 rounded-full bg-slate-100/80 border border-slate-200/60 overflow-x-auto nav-scroll">
            {mainTools.map((tool) => {
              const Icon = tool.icon;
              const active = pathname === tool.href;
              return (
                <Link
                  key={tool.name}
                  href={tool.href}
                  prefetch={false}
                  onMouseEnter={() => router.prefetch(tool.href)}
                  onTouchStart={() => router.prefetch(tool.href)}
                  onClick={() => handleLinkClick(tool.href)}
                  className={`flex items-center gap-1.5 px-2 xl:px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all ${
                    active
                      ? "bg-white text-violet-700 shadow-sm border border-slate-200/90 font-bold scale-102"
                      : `text-slate-600 ${tool.hoverBg}`
                  }`}
                >
                  <Icon className={`w-3.5 h-3.5 flex-shrink-0 ${active ? "text-violet-600" : tool.color}`} />
                  <span>{tool.name}</span>
                </Link>
              );
            })}
          </nav>

          {/* Search & Actions - Sleek Slim Layout */}
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            <button
              onClick={() => setSearchOpen(true)}
              aria-label="Search tools"
              aria-haspopup="dialog"
              aria-keyshortcuts="Control+k Meta+k"
              className="flex items-center gap-2 px-3 py-1.5 sm:py-2 rounded-full text-xs font-semibold bg-slate-100 hover:bg-slate-200/70 border border-slate-200/80 text-slate-600 hover:text-slate-900 transition-all shadow-sm"
              title="Quick Search Tools (Ctrl+K / Cmd+K)"
            >
              <Search className="w-3.5 h-3.5 text-violet-600" />
              <span className="hidden md:inline whitespace-nowrap">Search tools</span>
            </button>

            <Link
              href="/pdf/merge"
              prefetch={false}
              onMouseEnter={() => router.prefetch("/pdf/merge")}
              onClick={() => handleLinkClick("/pdf/merge")}
              className="hidden min-[400px]:inline-flex items-center gap-1.5 sm:gap-2 px-4 sm:px-5 py-2 rounded-full text-xs sm:text-sm font-bold btn-bubble btn-bubble-violet shadow-clay-pill whitespace-nowrap flex-shrink-0"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Launch Merger</span>
              <span className="sm:hidden">Merge</span>
            </Link>

            {/* Mobile Menu Trigger */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl bg-slate-100 border border-slate-200 text-slate-600 hover:text-slate-900"
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-navigation"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Collapsible Drawer */}
        {mobileMenuOpen && (
          <nav id="mobile-navigation" aria-label="Mobile navigation" className="lg:hidden mt-2 p-3.5 rounded-3xl bg-white/95 backdrop-blur-xl border border-slate-200 shadow-xl space-y-1.5 max-h-[75vh] overflow-y-auto">
            <div className="text-[11px] font-bold text-slate-600 uppercase tracking-wider px-3 pb-1">
              PDF Utilities
            </div>
            {searchable.map((item) => {
              const tool = { name: item.title, href: item.href, color: "text-violet-600" };
              const Icon = FileText;
              const active = pathname === tool.href;
              return (
                <Link
                  key={tool.name}
                  href={tool.href}
                  prefetch={false}
                  onMouseEnter={() => router.prefetch(tool.href)}
                  onTouchStart={() => router.prefetch(tool.href)}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleLinkClick(tool.href);
                  }}
                  className={`flex items-center justify-between p-2.5 rounded-2xl text-xs font-semibold transition-all ${
                    active
                      ? "bg-violet-50 text-violet-700 border border-violet-200 font-bold"
                      : "text-slate-700 hover:bg-slate-50"
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <Icon className={`w-4 h-4 ${tool.color}`} />
                    <span>{tool.name}</span>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600" />
                </Link>
              );
            })}
          </nav>
        )}

        {/* Quick Search Modal */}
        {searchOpen && (
          <dialog ref={searchDialog} aria-labelledby="tool-search-title" onCancel={() => setSearchOpen(false)} onClick={(event) => { if (event.target === event.currentTarget) setSearchOpen(false); }} className="tool-search-dialog">
            <div className="w-full max-w-xl bg-white border border-slate-200 rounded-3xl shadow-2xl p-6 overflow-hidden animate-in zoom-in-95 duration-150">
              <h2 id="tool-search-title" className="sr-only">Search MultiPDF Doc tools</h2>
              <div className="flex items-center gap-3 border-b border-slate-200 pb-4">
                <Search className="w-5 h-5 text-violet-600" />
                <input
                  type="text"
                  ref={searchInput}
                  aria-label="Search tools"
                  placeholder="Search PDF tools (e.g. merge, split, compress 200kb)..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full bg-transparent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-violet-600 text-sm text-slate-900 placeholder-slate-400 font-medium"
                />
                <button
                  onClick={() => setSearchOpen(false)}
                  className="text-xs px-2.5 py-1 rounded-full bg-slate-100 border border-slate-200 text-slate-500 hover:text-slate-900 font-bold"
                >
                  ESC
                </button>
              </div>

              <div className="mt-4 max-h-80 overflow-y-auto space-y-2">
                {filtered.length === 0 && <p role="status" className="p-4 text-sm text-slate-600">No tools found. Try PDF, invoice or grade.</p>}
                {filtered.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    prefetch={false}
                    onMouseEnter={() => router.prefetch(item.href)}
                    onClick={() => {
                      setSearchOpen(false);
                      handleLinkClick(item.href);
                    }}
                    className="flex items-center justify-between p-3.5 rounded-2xl bg-slate-50/70 hover:bg-violet-50/60 border border-transparent hover:border-violet-200 group transition-all"
                  >
                    <div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-violet-700 flex items-center gap-2">
                        <span>{item.title}</span>
                        <span className="text-[10px] px-2 py-0.5 whitespace-nowrap rounded-full bg-violet-100 text-violet-700 font-mono font-bold">
                          {item.badge}
                        </span>
                      </div>
                      <div className="text-xs text-slate-500 mt-0.5">
                        {item.desc}
                      </div>
                    </div>
                    <span className="text-xs font-bold text-violet-600 font-mono">
                      Open →
                    </span>
                  </Link>
                ))}
              </div>
            </div>
          </dialog>
        )}
      </header>
    </>
  );
}

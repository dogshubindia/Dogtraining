import { BookOpen, Download, FileText, ArrowRight, ShieldAlert } from 'lucide-react';
import { AuthorProfile } from '../data/types';
import { BOOK_IMAGES } from '../data/images';
import { BOOK_SUBTITLE, BOOK_TITLE } from '../data/bookAssembly';

interface CoverViewProps {
  author: AuthorProfile;
  totalPages: number;
  totalChapters: number;
  totalBreeds: number;
  completedCount: number;
  onStartReading: () => void;
  onOpenToc: () => void;
  onOpenFrontMatter: () => void;
  onOpenExport: () => void;
}

export function CoverView({
  author,
  totalPages,
  totalChapters,
  totalBreeds,
  completedCount,
  onStartReading,
  onOpenToc,
  onOpenFrontMatter,
  onOpenExport,
}: CoverViewProps) {
  const cover = BOOK_IMAGES.cover;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
      {/* Hardcover Editorial Hero */}
      <div className="grid items-stretch gap-10 lg:grid-cols-12">
        {/* Left: Luxury Book Cover Plate */}
        <div className="lg:col-span-5 flex flex-col">
          <div className="relative overflow-hidden bg-[#0F1F3A] border border-[#233E68] shadow-[0_32px_70px_-28px_rgba(15,31,58,0.5)] flex-1 flex flex-col">
            {/* Subtle interior gold hairline frame */}
            <div className="pointer-events-none absolute inset-4 border border-[#C9A35B]/45 z-10" />

            <div className="relative flex-1 min-h-[420px]">
              <img
                src={cover.src}
                alt={cover.alt}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A1529] via-[#0A1529]/35 to-[#0A1529]/55" />

              {/* Cover Typographic Lockup */}
              <div className="absolute inset-0 z-20 flex flex-col justify-between p-9 text-center">
                <div>
                  <p className="font-sans text-[10px] font-semibold tracking-[0.12em] sm:tracking-[0.2em] uppercase text-[#E6D3A8]">
                    {author.editionLabel}
                  </p>
                  <div className="mx-auto mt-3 h-px w-12 bg-[#C9A35B]/70" />
                </div>

                <div>
                  <h1 className="font-display text-4xl sm:text-[2.75rem] font-semibold leading-[1.05] tracking-tight text-[#FDFBF7]">
                    The Complete
                    <br />
                    Dog Mastery Guide
                  </h1>
                  <p className="mx-auto mt-3 max-w-xs font-serif text-xs italic leading-relaxed text-[#E6D3A8]">
                    Training · Health · Nutrition · Grooming
                    <br />
                    Behavior · Breeds · Business
                  </p>
                  <div className="mx-auto mt-5 h-px w-16 bg-[#C9A35B]/70" />
                  <p className="mt-3 font-sans text-xs tracking-[0.14em] uppercase text-[#F7F3EA]/90">
                    {author.name}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Editorial Publishing Manifesto & Primary Actions */}
        <div className="lg:col-span-7 flex flex-col justify-center py-2 lg:pl-4">
          <p className="font-sans text-xs font-medium tracking-[0.16em] uppercase text-[#8F6D2E]">
            Twelve-Part Illustrated Monograph · A4 Print-Ready Edition
          </p>

          <h2 className="mt-4 font-display text-4xl sm:text-5xl lg:text-[3.4rem] font-semibold leading-[1.08] text-[#0F1F3A]">
            {BOOK_TITLE}
          </h2>

          <p className="mt-4 max-w-2xl font-serif text-lg leading-relaxed text-[#354052]">
            {BOOK_SUBTITLE}.
          </p>

          <p className="mt-5 max-w-2xl font-serif text-[15px] leading-[1.78] text-[#5B6678]">
            Written for first-time families, seasoned handlers, breeders, and aspiring pet entrepreneurs alike—grounded in
            humane reward-based training, WSAVA and AAHA preventive medicine, peer-reviewed nutrition science, and
            indigenous Indian alongside global breed heritage.
          </p>

          {/* Primary Actions */}
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onStartReading}
              className="inline-flex items-center gap-2 bg-[#0F1F3A] px-6 py-3 font-sans text-sm font-medium text-[#FDFBF7] transition-colors hover:bg-[#182D50] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <BookOpen className="h-4 w-4" aria-hidden="true" />
              Begin Reading
            </button>
            <button
              type="button"
              onClick={onOpenExport}
              className="inline-flex items-center gap-2 border border-[#B48A3E] bg-[#FDFBF7] px-5 py-3 font-sans text-sm font-medium text-[#0F1F3A] transition-colors hover:bg-[#EDE5D4] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#B48A3E] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Download A4 PDF
            </button>
            <button
              type="button"
              onClick={onOpenToc}
              className="inline-flex items-center gap-1.5 px-3 py-3 font-sans text-sm font-medium text-[#354052] underline-offset-4 hover:text-[#0F1F3A] hover:underline whitespace-nowrap shrink-0 cursor-pointer"
            >
              Table of Contents
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="mt-5 flex flex-wrap items-center gap-4 text-xs font-sans text-[#5B6678]">
            <button
              type="button"
              onClick={onOpenFrontMatter}
              className="inline-flex items-center gap-1.5 hover:text-[#0F1F3A] underline-offset-4 hover:underline cursor-pointer"
            >
              <FileText className="h-3.5 w-3.5" aria-hidden="true" />
              Copyright, Disclaimer &amp; Foreword
            </button>
            {completedCount > 0 && (
              <>
                <span aria-hidden="true">·</span>
                <span className="tabular-nums text-[#8F6D2E] font-medium">
                  Reading progress: {completedCount} of {totalChapters} chapters completed
                </span>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Clean Full-Width 4-Column Edition Strip */}
      <div className="mt-12 grid grid-cols-2 border-y border-[#DDD1B8] py-7 lg:grid-cols-4">
        <div className="px-4 py-2 lg:border-r lg:border-[#EDE5D4]">
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">{totalPages}</p>
          <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">Formatted A4 Print Pages</p>
        </div>
        <div className="px-4 py-2 lg:border-r lg:border-[#EDE5D4]">
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">
            {totalChapters}
          </p>
          <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">Chapters Across 12 Parts</p>
        </div>
        <div className="px-4 py-2 lg:border-r lg:border-[#EDE5D4]">
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">
            {totalBreeds}
          </p>
          <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">Global &amp; Indian Breed Profiles</p>
        </div>
        <div className="px-4 py-2">
          <p className="font-display text-3xl sm:text-4xl font-semibold text-[#0F1F3A] tabular-nums">11</p>
          <p className="mt-1 font-sans text-xs tracking-wide text-[#5B6678]">Interactive Care Templates</p>
        </div>
      </div>

      {/* Editorial Feature Band: Visual Plates Preview */}
      <div className="mt-12">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-6">
          <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#0F1F3A]">
            Inside This Illustrated Publication
          </h3>
          <span className="font-sans text-xs text-[#5B6678]">
            Original photography · Vector diagrams · Clickable PDF bookmarks
          </span>
        </div>
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { img: BOOK_IMAGES.training, title: 'Humane Training', sub: 'Part II · 18 Chapters' },
            { img: BOOK_IMAGES.nutrition, title: 'Clinical Nutrition', sub: 'Part IV · 14 Chapters' },
            { img: BOOK_IMAGES.grooming, title: 'Cooperative Grooming', sub: 'Part V · 10 Chapters' },
            { img: BOOK_IMAGES.indianBreeds, title: 'Global & Indian Breeds', sub: 'Part VII · 24 Profiles' },
          ].map((card) => (
            <div key={card.title} className="group border border-[#E5DCC9] bg-white">
              <div className="aspect-[4/3] overflow-hidden bg-[#EDE5D4]">
                <img
                  src={card.img.src}
                  alt={card.img.alt}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </div>
              <div className="p-4">
                <p className="font-sans text-[11px] text-[#8F6D2E]">{card.sub}</p>
                <p className="mt-1 font-display text-xl font-semibold text-[#0F1F3A]">{card.title}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

interface FrontMatterViewProps {
  author: AuthorProfile;
  totalPages: number;
  onEditAuthor: () => void;
  onOpenToc: () => void;
}

export function FrontMatterView({ author, totalPages, onEditAuthor, onOpenToc }: FrontMatterViewProps) {
  return (
    <div className="mx-auto max-w-[820px] px-4 py-10 sm:px-6">
      <div className="a4-paper-sheet p-8 sm:p-14 space-y-14">
        {/* Title Page */}
        <section className="text-center border-b border-[#EDE5D4] pb-12">
          <p className="font-sans text-[11px] font-semibold tracking-[0.2em] uppercase text-[#8F6D2E]">
            {author.editionLabel}
          </p>
          <h1 className="mt-6 font-display text-4xl sm:text-5xl font-semibold text-[#0F1F3A] leading-tight">
            {BOOK_TITLE}
          </h1>
          <p className="mx-auto mt-4 max-w-xl font-serif text-base italic text-[#5B6678]">{BOOK_SUBTITLE}</p>
          <div className="mx-auto my-8 h-px w-20 bg-[#B48A3E]" />
          <p className="font-display text-2xl font-medium text-[#0F1F3A]">{author.name}</p>
          <p className="mt-1 font-sans text-xs text-[#5B6678]">{author.credentials}</p>
          <p className="mt-8 font-sans text-xs tracking-widest uppercase text-[#5B6678]">
            {author.publisherName} · {author.city}
          </p>
        </section>

        {/* Copyright */}
        <section className="border-b border-[#EDE5D4] pb-12">
          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
            Page iii · Copyright &amp; Edition Notice
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F1F3A]">Copyright Information</h2>
          <div className="prose-book mt-4 space-y-3 text-sm text-[#354052]">
            <p>
              © {author.copyrightYear} {author.name} / {author.publisherName}. All rights reserved.
            </p>
            <p>
              No part of this publication may be reproduced, distributed, or transmitted in any form or by any means
              without prior written permission from the copyright holder, except brief quotations in reviews and
              personal household printing of the Part XII templates for non-commercial companion care.
            </p>
            <p>
              Format: A4 Portrait ({totalPages} structured pages) · Primary palette: Deep Navy, Warm Cream, White &amp;
              Antique Gold · Typography: Cormorant Garamond, Source Serif 4 &amp; DM Sans.
            </p>
            <p className="font-sans text-xs text-[#5B6678]">
              Contact: {author.email} · {author.website}{' '}
              <button
                type="button"
                onClick={onEditAuthor}
                className="ml-2 underline text-[#8F6D2E] hover:text-[#0F1F3A] cursor-pointer"
              >
                Edit author &amp; copyright details
              </button>
            </p>
          </div>
        </section>

        {/* Medical & Animal Welfare Disclaimer */}
        <section className="border border-[#E5DCC9] bg-[#FDFBF7] p-7">
          <div className="flex items-start gap-3">
            <ShieldAlert className="h-5 w-5 text-[#8F6D2E] shrink-0 mt-1" aria-hidden="true" />
            <div>
              <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
                Page iv · Important Notice
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#0F1F3A]">
                Medical, Behavioral &amp; Legal Disclaimer
              </h2>
              <div className="prose-book mt-3 space-y-3 text-sm">
                <p>
                  This ebook is strictly educational and informational. It does not constitute veterinary diagnosis,
                  medical prescription, emergency treatment, clinical behavioral assessment, legal advice, or tax
                  guidance. Always consult a licensed veterinarian for any illness, injury, dietary formulation, or
                  sudden behavioral change, and seek credentialed force-free behavior professionals for aggression or
                  bite-risk cases.
                </p>
                <p>
                  This edition explicitly opposes punishment-based abuse (prong, choke, or shock collars), delaying
                  emergency veterinary care, unverified home remedies, and presenting unformulated homemade diets as
                  nutritionally complete without veterinary nutritionist oversight.
                </p>
                <p>
                  Case studies in Part XI and in-chapter illustrations are clearly marked as composite hypothetical
                  educational scenarios where noted. Business and Indian regulatory references (including AWBI, KCI,
                  and FSSAI portals) provide general orientation only—verify current statutes with qualified local
                  attorneys and chartered accountants before launching commercial operations.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Dedication */}
        <section className="text-center border-b border-[#EDE5D4] pb-12">
          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
            Page v · Dedication
          </p>
          <blockquote className="mx-auto mt-6 max-w-lg font-display text-2xl italic leading-relaxed text-[#0F1F3A]">
            “{author.dedication}”
          </blockquote>
        </section>

        {/* Foreword */}
        <section>
          <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
            Page vi · Foreword
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#0F1F3A]">
            Why a Complete, Humane Manual Matters Today
          </h2>
          <div className="prose-book drop-cap mt-5 space-y-4">
            <p>
              Bringing a dog into your life is one of humanity’s oldest joys—yet modern guardians navigate more noise,
              conflicting myths, and aggressive pet-marketing than any generation before. One feed urges harsh alpha
              corrections; another promises miracle raw bowls; a third markets high-drive arctic puppies inside sunlit
              tropical apartments.
            </p>
            <p>
              This guide gathers trusted, evidence-based stewardship inside one calm, structured volume. From decoding
              subtle lip-licks and teaching joyful recalls to balancing WSAVA nutrition ratios, honoring India’s
              extraordinary indigenous breeds, and building ethical pet businesses grounded in lasting trust, every
              chapter pairs clear science with practical daily worksheets.
            </p>
            <p>
              Move at your own pace. Bookmark chapters relevant to your dog’s life stage today, print the Part XII
              checklists straight onto your refrigerator door, and keep your veterinarian close as your lifelong partner.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap justify-between gap-4 border-t border-[#EDE5D4] pt-6">
            <button
              type="button"
              onClick={onOpenToc}
              className="inline-flex items-center gap-2 bg-[#0F1F3A] px-5 py-2.5 font-sans text-sm font-medium text-white hover:bg-[#182D50] cursor-pointer"
            >
              Proceed to Table of Contents
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}

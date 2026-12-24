import { useState } from 'react';
import { Check, Printer, RotateCcw, ChevronDown } from 'lucide-react';
import { FaqItem, ResourceTemplate } from '../data/types';
import { AppLang, HINDI_CHECKLIST_TRANSLATIONS, UI_LABELS } from '../data/hindiI18n';

interface ResourcesViewProps {
  lang: AppLang;
  templates: ResourceTemplate[];
  faqs: FaqItem[];
  checkedItems: Record<string, boolean>;
  tableNotes: Record<string, string>;
  onToggleCheck: (itemId: string) => void;
  onResetTemplate: (template: ResourceTemplate) => void;
  onUpdateTableNote: (cellKey: string, value: string) => void;
}

export function ResourcesView({
  lang,
  templates,
  faqs,
  checkedItems,
  tableNotes,
  onToggleCheck,
  onResetTemplate,
  onUpdateTableNote,
}: ResourcesViewProps) {
  const ui = UI_LABELS[lang].resources;
  const isHi = lang === 'hi';
  const [selectedId, setSelectedId] = useState<string>(templates[0].id);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const active = templates.find((t) => t.id === selectedId) || templates[0];

  const completedCount = active.items ? active.items.filter((i) => checkedItems[i.id]).length : 0;

  return (
    <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8 space-y-12">
      <div className="border-b border-[#DDD1B8] pb-6">
        <p className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F6D2E]">
          {ui.eyebrow}
        </p>
        <div className="mt-2 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl font-semibold text-[#0F1F3A]">
              {ui.title}
            </h1>
            <p className="mt-2 max-w-2xl font-serif text-base text-[#354052]">
              {ui.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={() => window.print()}
            className="no-print inline-flex items-center gap-2 bg-[#0F1F3A] px-4 py-2.5 font-sans text-sm font-medium text-white hover:bg-[#182D50] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Printer className="h-4 w-4" aria-hidden="true" />
            {ui.printActive}
          </button>
        </div>
      </div>

      {/* Layout: Left Template List + Right Printable Sheet */}
      <div className="grid gap-8 lg:grid-cols-12">
        <nav className="no-print lg:col-span-4 space-y-1.5" aria-label="Resource templates">
          {templates.map((tpl) => {
            const isSelected = tpl.id === active.id;
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSelectedId(tpl.id)}
                className={`block w-full border px-4 py-3 text-left transition-colors cursor-pointer ${
                  isSelected
                    ? 'border-[#0F1F3A] bg-[#0F1F3A] text-white'
                    : 'border-[#E5DCC9] bg-white text-[#1C2331] hover:border-[#0F1F3A]'
                }`}
              >
                <span className={`block font-sans text-[10px] uppercase tracking-wider ${isSelected ? 'text-[#E6D3A8]' : 'text-[#8F6D2E]'}`}>
                  {tpl.category} · {tpl.type === 'checklist' ? ui.checklistType : ui.tableType}
                </span>
                <span className="mt-0.5 block font-serif text-sm font-semibold">{tpl.title}</span>
              </button>
            );
          })}
        </nav>

        <section className="lg:col-span-8">
          <div className="a4-paper-sheet p-6 sm:p-10">
            <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#DDD1B8] pb-4">
              <div>
                <p className="font-sans text-[11px] font-semibold tracking-[0.16em] uppercase text-[#8F6D2E]">
                  {active.category}
                </p>
                <h2 className="mt-1 font-display text-3xl font-semibold text-[#0F1F3A]">{active.title}</h2>
                <p className="mt-1 font-serif text-sm text-[#5B6678]">{active.description}</p>
              </div>
              {active.type === 'checklist' && active.items && (
                <div className="flex items-center gap-3">
                  <span className="font-sans text-xs font-medium tabular-nums text-[#1F5C44]">
                    {ui.doneLabel(completedCount, active.items.length)}
                  </span>
                  <button
                    type="button"
                    onClick={() => onResetTemplate(active)}
                    className="no-print inline-flex items-center gap-1 border border-[#DDD1B8] px-2.5 py-1 font-sans text-xs text-[#354052] hover:border-[#0F1F3A] cursor-pointer"
                  >
                    <RotateCcw className="h-3 w-3" aria-hidden="true" />
                    {ui.reset}
                  </button>
                </div>
              )}
            </div>

            {active.type === 'checklist' && active.items && (
              <ul className="mt-6 divide-y divide-[#EDE5D4]">
                {active.items.map((item) => {
                  const done = !!checkedItems[item.id];
                  const itemLabel = isHi ? HINDI_CHECKLIST_TRANSLATIONS[item.id] ?? item.label : item.label;
                  return (
                    <li key={item.id} className="py-3">
                      <label className="flex items-start gap-3 cursor-pointer">
                        <button
                          type="button"
                          role="checkbox"
                          aria-checked={done}
                          onClick={() => onToggleCheck(item.id)}
                          className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center border transition-colors ${
                            done
                              ? 'border-[#1F5C44] bg-[#1F5C44] text-white'
                              : 'border-[#B5A98F] bg-[#FDFBF7] hover:border-[#0F1F3A]'
                          }`}
                        >
                          {done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                        </button>
                        <span className={`font-serif text-[15px] leading-relaxed ${done ? 'line-through text-[#7B8494]' : 'text-[#1C2331]'}`}>
                          {itemLabel}
                        </span>
                      </label>
                    </li>
                  );
                })}
              </ul>
            )}

            {active.type === 'table' && active.columns && active.sampleRows && (
              <div className="mt-6 overflow-x-auto">
                <table className="w-full border-collapse border border-[#DDD1B8] text-left font-sans text-xs">
                  <thead>
                    <tr className="bg-[#0F1F3A] text-white">
                      {active.columns.map((col) => (
                        <th key={col} className="border border-[#182D50] px-3 py-2.5 font-semibold">
                          {col}
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {active.sampleRows.map((row, rIdx) => (
                      <tr key={rIdx} className={rIdx % 2 === 0 ? 'bg-white' : 'bg-[#FDFBF7]'}>
                        {row.map((val, cIdx) => {
                          const cellKey = `${active.id}-${rIdx}-${cIdx}`;
                          if (cIdx === 0) {
                            return (
                              <td key={cIdx} className="border border-[#E5DCC9] px-3 py-2 font-semibold text-[#0F1F3A]">
                                {val}
                              </td>
                            );
                          }
                          return (
                            <td key={cIdx} className="border border-[#E5DCC9] p-1">
                              <input
                                type="text"
                                aria-label={`${active.columns?.[cIdx]} for ${row[0]}`}
                                value={tableNotes[cellKey] ?? val}
                                onChange={(e) => onUpdateTableNote(cellKey, e.target.value)}
                                className="w-full bg-transparent px-2 py-1.5 font-sans text-xs text-[#1C2331] focus:bg-[#FDFBF7] focus:outline-1 focus:outline-[#B48A3E]"
                              />
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="mt-3 font-sans text-[11px] text-[#5B6678]">
                  Click any cell to personalize before printing. Edits save automatically in your browser.
                </p>
              </div>
            )}
          </div>
        </section>
      </div>

      {/* Frequently Asked Questions */}
      <section className="no-print border-t border-[#DDD1B8] pt-10">
        <p className="font-sans text-[11px] font-semibold tracking-[0.18em] uppercase text-[#8F6D2E]">
          Quick Answers
        </p>
        <h2 className="mt-1 font-display text-3xl font-semibold text-[#0F1F3A]">{ui.faqTitle}</h2>
        <div className="mt-6 divide-y divide-[#DDD1B8] border-y border-[#DDD1B8] bg-white">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={faq.question}>
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left hover:bg-[#FDFBF7] cursor-pointer"
                >
                  <div>
                    <p className="font-sans text-[10px] font-semibold uppercase tracking-wider text-[#8F6D2E]">
                      {faq.category}
                    </p>
                    <p className="mt-0.5 font-serif text-base font-semibold text-[#0F1F3A]">{faq.question}</p>
                  </div>
                  <ChevronDown
                    className={`h-4 w-4 text-[#5B6678] shrink-0 transition-transform ${isOpen ? 'rotate-180' : ''}`}
                    aria-hidden="true"
                  />
                </button>
                {isOpen && (
                  <p className="px-5 pb-5 font-serif text-sm leading-relaxed text-[#354052]">{faq.answer}</p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

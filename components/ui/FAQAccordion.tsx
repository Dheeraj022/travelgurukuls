"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import type { FAQItem } from "@/types";

interface FAQAccordionProps {
  items: FAQItem[];
}

export function FAQAccordion({ items }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <div className="divide-y divide-[#E8E6E2] border-y border-[#E8E6E2]">
      {items.map((item, index) => {
        const isOpen = openIndex === index;
        const panelId = `faq-panel-${index}`;
        const buttonId = `faq-button-${index}`;

        return (
          <div key={item.question} className="py-1">
            <button
              id={buttonId}
              type="button"
              aria-expanded={isOpen}
              aria-controls={panelId}
              onClick={() => setOpenIndex(isOpen ? null : index)}
              className="w-full flex items-center justify-between gap-4 py-5 text-left group"
            >
              <span className="font-serif text-lg sm:text-xl text-[#172B3D] group-hover:text-[#F07828] transition-colors">
                {item.question}
              </span>
              <span
                className={`shrink-0 w-8 h-8 rounded-full border border-[#E8E6E2] flex items-center justify-center transition-all duration-300 ${
                  isOpen
                    ? "bg-[#172B3D] border-[#172B3D] text-white rotate-180"
                    : "bg-white text-[#172B3D] group-hover:border-[#F07828] group-hover:text-[#F07828]"
                }`}
              >
                <ChevronDown className="w-4 h-4" />
              </span>
            </button>
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              className={`grid transition-all duration-300 ease-out ${
                isOpen ? "grid-rows-[1fr] opacity-100 pb-5" : "grid-rows-[0fr] opacity-0"
              }`}
            >
              <div className="overflow-hidden">
                <p className="text-[0.95rem] leading-relaxed text-[#70757A] max-w-3xl">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

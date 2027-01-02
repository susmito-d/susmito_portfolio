"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type Item = { question: string; answer: string };

export default function Accordion({ items }: { items: Item[] }) {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <div className="accordion">
      {items.map((item, i) => {
        const isOpen = open === i;
        return (
          <div className="acc-item" key={item.question}>
            <h3>
              <button
                type="button"
                id={`acc-trigger-${i}`}
                className="acc-trigger"
                aria-expanded={isOpen}
                aria-controls={`acc-panel-${i}`}
                onClick={() => setOpen(isOpen ? null : i)}
              >
                {item.question}
                <ChevronDown size={18} strokeWidth={1.5} />
              </button>
            </h3>
            <div className="acc-panel" id={`acc-panel-${i}`} data-open={isOpen} role="region" aria-labelledby={`acc-trigger-${i}`}>
              <div>
                <p>{item.answer}</p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}

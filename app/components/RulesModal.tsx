"use client";

import type { Rules } from "@/types/rules";

type RulesModalProps = {
  open: boolean;
  onClose: () => void;
  sections: Rules[];
};

export default function RulesModal({
  open,
  onClose,
  sections,
}: RulesModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-4"
      onClick={onClose}
    >
      <div
        className="max-h-[85vh] w-full max-w-3xl overflow-hidden rounded-3xl bg-white shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-neutral-200 px-6 py-4">
          <div>
            <h2 className="text-2xl font-bold text-black">Rules</h2>
            <p className="mt-1 text-sm text-neutral-600">
              Quick reference for gameplay
            </p>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-xl border border-neutral-300 px-3 py-2 text-sm text-black font-semibold"
          >
            Close
          </button>
        </div>

        <div className="max-h-[calc(85vh-88px)] overflow-y-auto px-6 py-5">
          <div className="space-y-4">
            {sections.map((section) => (
              <details
                key={section.id}
                className="rounded-2xl border border-neutral-200 bg-neutral-50 p-4"
              >
                <summary className="cursor-pointer list-none font-semibold">
                  <div className="flex items-center justify-between gap-3 text-black">
                    <span>{section.title}</span>
                    <span className="text-sm text-neutral-500">Open</span>
                  </div>
                </summary>

                <ul className="mt-4 space-y-2 text-sm leading-6 text-neutral-700">
                  {section.content.map((item, index) => (
                    <li key={index} className="rounded-xl bg-white px-3 py-2">
                      {item}
                    </li>
                  ))}
                </ul>
              </details>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

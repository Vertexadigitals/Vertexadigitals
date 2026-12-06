"use client";

import { useEffect, useState } from "react";

type TableOfContentsProps = {
  items: { text: string; anchor: string }[];
};

export function TableOfContents({ items }: TableOfContentsProps) {
  const [activeAnchor, setActiveAnchor] = useState<string | null>(null);

  useEffect(() => {
    const headings = items
      .map((item) => document.getElementById(item.anchor))
      .filter((el): el is HTMLElement => el !== null);

    if (headings.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((entry) => entry.isIntersecting);
        if (visible.length > 0) {
          setActiveAnchor(visible[0].target.id);
        }
      },
      { rootMargin: "-100px 0px -70% 0px" }
    );

    headings.forEach((heading) => observer.observe(heading));
    return () => observer.disconnect();
  }, [items]);

  function handleClick(anchor: string) {
    document.getElementById(anchor)?.scrollIntoView({ behavior: "smooth" });
  }

  const list = (
    <ul className="flex flex-col gap-3 border-l border-white/10">
      {items.map((item) => (
        <li key={item.anchor}>
          <button
            type="button"
            onClick={() => handleClick(item.anchor)}
            className={`-ml-px border-l-2 pl-4 text-left text-sm transition-colors ${
              activeAnchor === item.anchor
                ? "border-white text-white"
                : "border-transparent text-neutral-500 hover:text-white"
            }`}
          >
            {item.text}
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <div>
      {/* Mobile: collapsible */}
      <details className="mb-8 rounded-[1.5rem] border border-white/12 bg-white/3 p-5 lg:hidden">
        <summary className="cursor-pointer text-sm font-medium text-white">
          Table of Contents
        </summary>
        <div className="mt-4">{list}</div>
      </details>

      {/* Desktop: sticky sidebar — outer div is the grid cell (stretches to article height),
          inner div sticks within that tall containing block */}
      <div className="sticky top-32 hidden lg:block">
        <p className="mb-5 text-[11px] tracking-[0.22em] text-neutral-500 uppercase">
          On this page
        </p>
        {list}
      </div>
    </div>
  );
}

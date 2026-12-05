"use client";

import { useState } from "react";

const ABOUT_TEXT =
  "Shakti Tools & Hardware Store® offers a wide range of digital and analog multimeters, clamp meters and measuring instruments for electricians, engineers, students and DIY users in Delhi. Choose from trusted brands with accurate readings, robust build quality and warranty-backed performance.";

const PREVIEW_LENGTH = 140;

export default function FooterAbout() {
  const [expanded, setExpanded] = useState(false);
  const isLong = ABOUT_TEXT.length > PREVIEW_LENGTH;

  const text =
    expanded || !isLong
      ? ABOUT_TEXT
      : `${ABOUT_TEXT.slice(0, PREVIEW_LENGTH).trimEnd()}...`;

  return (
    <div className="mt-5 max-w-sm">
      <p className="text-[15px] leading-7 text-white">{text}</p>

      {isLong && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          className="mt-2 cursor-pointer text-[15px] font-semibold text-white transition-colors hover:text-[#E3A008]"
        >
          {expanded ? "View Less" : "View More"}
        </button>
      )}
    </div>
  );
}

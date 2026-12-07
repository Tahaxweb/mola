"use client";

import Image from "next/image";
import { useState } from "react";
import { facts } from "@/lib/products";

export function FunFact() {
  const [i, setI] = useState(0);
  return (
    <div className="fact">
      <Image className="fact-img" src="/img/g/doodle-fact.png" alt="Eğlenceli bilgi" width={900} height={600} />
      <div className="fact-body">
        <p key={i} className="fact-text">{facts[i]}</p>
        <div className="seg">
          <button onClick={() => setI((i + facts.length - 1) % facts.length)} aria-label="Önceki"><i className="ri-arrow-left-line" /></button>
          <button onClick={() => setI((i + 1) % facts.length)} aria-label="Sonraki"><i className="ri-arrow-right-line" /></button>
        </div>
      </div>
    </div>
  );
}

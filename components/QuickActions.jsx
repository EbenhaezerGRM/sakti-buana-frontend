"use client";
import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle } from "lucide-react";
import { wa } from "../lib/catalog";
export default function QuickActions() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    function onScroll() {
      setVisible(window.scrollY > 420);
    }
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <div className="quick">
      {visible && (
        <a href="#atas" aria-label="Kembali ke atas">
          <ArrowUp />
        </a>
      )}
      <a
        href={wa}
        aria-label="Buka WhatsApp PT Sakti Buana Perkasa"
        title="Chat WhatsApp"
      >
        <MessageCircle />
      </a>
    </div>
  );
}

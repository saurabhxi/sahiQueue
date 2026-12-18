import React, { useEffect, useState } from "react";
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import StageDemo from "./components/StageDemo";
import LandingSections from "./components/LandingSections";
import { INITIAL_QUEUE, STORAGE_KEY } from "./data/mockData";

function loadInitialTokens() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return INITIAL_QUEUE;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : INITIAL_QUEUE;
  } catch {
    return INITIAL_QUEUE;
  }
}

export default function App() {
  const [tokens, setTokens] = useState(loadInitialTokens);
  const [autoStartSignal, setAutoStartSignal] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(tokens));
    } catch {
      // Ignore storage quota / privacy mode errors
    }
  }, [tokens]);

  const scrollToDemo = () => {
    document.getElementById("demo")?.scrollIntoView({ behavior: "smooth" });
  };

  const handleStartAutoDemo = () => {
    scrollToDemo();
    setAutoStartSignal((n) => n + 1);
  };

  const handleIssueToken = (payload) => {
    const maxNum = tokens.reduce((max, item) => {
      const m = /SQ-UP-(\d+)/.exec(item.id);
      return m ? Math.max(max, Number(m[1])) : max;
    }, 103);

    const newToken = {
      id: `SQ-UP-${maxNum + 1}`,
      ...payload,
    };

    setTokens((prev) => [newToken, ...prev]);
    return newToken;
  };

  const handleUpdateStatus = (tokenId, nextStatus) => {
    setTokens((prev) =>
      prev.map((item) =>
        item.id === tokenId ? { ...item, status: nextStatus } : item,
      ),
    );
  };

  const handleResetQueue = () => {
    setTokens(INITIAL_QUEUE);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_QUEUE));
    } catch {
      // Ignore storage errors
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F9FC] text-[#1E293B]">
      <Navbar onJumpDemo={scrollToDemo} />
      <Hero onStartDemo={scrollToDemo} onAutoDemo={handleStartAutoDemo} />
      <StageDemo
        tokens={tokens}
        onIssueToken={handleIssueToken}
        onUpdateStatus={handleUpdateStatus}
        onResetQueue={handleResetQueue}
        autoStartSignal={autoStartSignal}
      />
      <LandingSections onJumpDemo={scrollToDemo} />
    </div>
  );
}

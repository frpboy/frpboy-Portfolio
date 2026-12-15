"use client";

import dynamic from "next/dynamic";
import { useEffect, useState } from "react";

// The assistant (and the mini terminal it renders) is a chat widget: nothing
// about it is needed to paint the page. Mount it once the browser is idle, or
// as soon as the visitor shows intent, so its JavaScript never competes with
// the first render. Behaviour after mount is unchanged.
const PortfolioAssistant = dynamic(() => import("./PortfolioAssistant"), { ssr: false });

type IdleWindow = Window & {
  requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
  cancelIdleCallback?: (id: number) => void;
};

export default function DeferredAssistant() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (ready) return;
    const w = window as IdleWindow;
    const activate = () => setReady(true);

    let idleId: number | undefined;
    let timer: number | undefined;
    if (typeof w.requestIdleCallback === "function") {
      idleId = w.requestIdleCallback(activate, { timeout: 2500 });
    } else {
      timer = window.setTimeout(activate, 1500);
    }

    const events: Array<keyof WindowEventMap> = ["pointerdown", "keydown", "scroll", "touchstart"];
    events.forEach((name) => window.addEventListener(name, activate, { once: true, passive: true }));

    return () => {
      if (idleId !== undefined && typeof w.cancelIdleCallback === "function") w.cancelIdleCallback(idleId);
      if (timer !== undefined) window.clearTimeout(timer);
      events.forEach((name) => window.removeEventListener(name, activate));
    };
  }, [ready]);

  return ready ? <PortfolioAssistant /> : null;
}

"use client";

import { useEffect, useSyncExternalStore } from "react";
import { usePathname } from "next/navigation";
import Script from "next/script";

declare global {
  interface Window {
    dataLayer?: unknown[];
    gtag?: (...args: unknown[]) => void;
  }
}

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener("analytics-choice", notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener("analytics-choice", notify);
  };
}
function consent() {
  try {
    return localStorage.getItem("analytics") === "yes";
  } catch {
    return false;
  }
}

export default function Analytics({ id }: { id: string }) {
  const enabled = useSyncExternalStore(subscribe, consent, () => false);
  const path = usePathname();
  useEffect(() => {
    Reflect.set(window, "ga-disable-" + id, !enabled);
    if (!enabled) return;
    if (!window.gtag) {
      window.dataLayer = window.dataLayer || [];
      window.gtag = function () {
        // Google accepts an Arguments object for queued commands.
        // eslint-disable-next-line prefer-rest-params
        window.dataLayer!.push(arguments);
      };
      window.gtag("js", new Date());
      window.gtag("config", id, {
        send_page_view: false,
        allow_google_signals: false,
        allow_ad_personalization_signals: false,
      });
      import("web-vitals").then(({ onCLS, onINP, onLCP }) => {
        function report(metric: { name: string; value: number }) {
          window.gtag?.("event", metric.name, {
            value: Math.round(metric.value * (metric.name === "CLS" ? 1000 : 1)),
            non_interaction: true,
          });
        }
        onCLS(report);
        onINP(report);
        onLCP(report);
      });
    }
    window.gtag("event", "page_view", { page_location: location.origin + path, page_path: path });
  }, [enabled, id, path]);

  function toggle() {
    try {
      localStorage.setItem("analytics", enabled ? "no" : "yes");
    } catch {}
    if (enabled) {
      Reflect.set(window, "ga-disable-" + id, true);
      location.reload();
    } else window.dispatchEvent(new Event("analytics-choice"));
  }
  return (
    <div className="mx-auto max-w-6xl px-4 pb-6 text-sm">
      {enabled && <Script src={"https://www.googletagmanager.com/gtag/js?id=" + id} />}
      <p>Optional Google Analytics cookies help measure page speed and popular articles.</p>
      <button className="mt-2 font-semibold underline" onClick={toggle}>
        {enabled ? "Disable analytics" : "Allow analytics"}
      </button>
    </div>
  );
}

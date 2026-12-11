"use client";

import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { ChatRequestForm, type LeadContext } from "@/components/LeadForms";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { DRAFT_KEY } from "@/app/contact/booking-schema";
import { chatConfigured, openVendorChat, preloadChat } from "@/lib/chat";
import { track } from "@/lib/track";

type OpenChat = (location: string, service?: string) => void;
const ChatCtx = createContext<OpenChat>(() => {});

/** Opens live chat from anywhere on the page. Falls back to the chat request card when no vendor can be reached. */
export const useChat = () => useContext(ChatCtx);

/** The site address the visitor typed into a booking form, if they got that far. */
function draftSiteUrl(): string | undefined {
  for (const type of ["fix", "project", "check"]) {
    try {
      const raw = sessionStorage.getItem(`${DRAFT_KEY}:${type}`);
      const url = raw ? (JSON.parse(raw) as { siteUrl?: string }).siteUrl : "";
      if (url) return url;
    } catch {
      // Storage blocked or corrupt: context is a nice-to-have, never a blocker.
    }
  }
  return undefined;
}

/** The service or guide a page is about, taken from its path. Undefined on pages that are about nothing specific. */
function problemFromPath(path: string): string | undefined {
  const parts = path.split("/").filter(Boolean);
  if (parts[0] === "guides" && parts[1]) return parts[1];
  // A service lives at /<hub>/<service>/; one segment is a hub, three is a city.
  if (parts.length === 2) return parts[1];
  return undefined;
}

export function ChatProvider({ children }: { children: ReactNode }) {
  const path = usePathname();
  // What the card was opened about, carried into the request so the engineer knows the page and problem.
  const [fallback, setFallback] = useState<LeadContext | null>(null);
  const lastTrigger = useRef<HTMLElement | null>(null);

  // Warm the vendor script when the browser is idle, never during the critical path.
  useEffect(() => {
    if (!chatConfigured) return;
    const id = window.setTimeout(preloadChat, 0);
    return () => window.clearTimeout(id);
  }, []);

  const open = useCallback<OpenChat>(
    (location, service) => {
      track("cta_chat_open", { location, service });
      lastTrigger.current = document.activeElement as HTMLElement | null;
      // The caller knows the slug on a CTA; from the floating launcher, the page itself is the context.
      const problem = service ?? problemFromPath(path);
      const siteUrl = draftSiteUrl();
      void openVendorChat({ path, problem, siteUrl }).then((ok) => {
        if (!ok) setFallback({ page: path, topic: problem, siteUrl });
      });
    },
    [path],
  );

  const close = () => {
    setFallback(null);
    // Escape, a click outside or Done puts focus back on the button that opened the card.
    setTimeout(() => lastTrigger.current?.focus(), 0);
  };

  return (
    <ChatCtx.Provider value={open}>
      {children}
      <Dialog open={!!fallback} onOpenChange={(o) => !o && close()}>
        {/* As the mockup: a card bottom-right from 900px, a bottom sheet below. The form owns the
            title, so the thank-you state can replace the whole card. */}
        <DialogContent
          className="max-h-[calc(100dvh-2rem)] overflow-auto p-[22px] max-[899px]:top-auto max-[899px]:bottom-0 max-[899px]:w-full max-[899px]:max-w-none max-[899px]:rounded-b-none max-[899px]:pb-[calc(22px+env(safe-area-inset-bottom))] min-[900px]:top-auto min-[900px]:right-6 min-[900px]:bottom-24 min-[900px]:left-auto min-[900px]:w-[min(400px,calc(100%-2rem))] min-[900px]:translate-x-0"
        >
          {!chatConfigured ? null : (
            <p className="mb-3 text-sm text-muted">The chat window did not load, often because of a browser extension. Leave your details instead.</p>
          )}
          <ChatRequestForm onDone={close} context={fallback ?? undefined} />
        </DialogContent>
      </Dialog>
    </ChatCtx.Provider>
  );
}

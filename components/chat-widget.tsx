"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { Loader2 } from "lucide-react";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { cn } from "@/lib/utils";

const CHAT_APP_URL = "https://ai-powered-app-client.vercel.app/";

/** Dispatch on window to open the chat from anywhere — the widget is mounted
 *  once in the root layout, so other components cannot reach its state. */
export const OPEN_CHAT_EVENT = "chat:open";

export function openChat(location: string) {
  window.dispatchEvent(
    new CustomEvent(OPEN_CHAT_EVENT, { detail: { location } }),
  );
}

export function ChatWidget() {
  const [loaded, setLoaded] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const handleOpen = (e: Event) => {
      const { location } = (e as CustomEvent<{ location: string }>).detail;
      track("chat_open", { location });
      setOpen(true);
    };
    window.addEventListener(OPEN_CHAT_EVENT, handleOpen);
    return () => window.removeEventListener(OPEN_CHAT_EVENT, handleOpen);
  }, []);

  return (
    // No trigger of its own: the panel opens only through openChat(), from the
    // hero's "Ask my AI agent" button.
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side="right"
        className={cn(
          "gap-0 w-full data-[side=right]:w-full sm:max-w-md"
        )}
      >
        {/* Accessible title (visually hidden) */}
        <SheetTitle className="sr-only">Ask my AI agent</SheetTitle>

        {/* Embedded chat app */}
        <div className="relative flex-1 overflow-hidden">
          {!loaded && (
            <div className="absolute inset-0 flex items-center justify-center bg-bg">
              <Loader2 className="size-6 animate-spin text-accent" />
            </div>
          )}
          <iframe
            src={CHAT_APP_URL}
            title="AI chat assistant"
            onLoad={() => setLoaded(true)}
            className="h-full w-full border-0"
            allow="clipboard-write; microphone"
          />
        </div>
      </SheetContent>
    </Sheet>
  );
}

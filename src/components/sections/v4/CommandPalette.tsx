"use client";

import { ChatCircleTextIcon, MagnifyingGlassIcon } from "@phosphor-icons/react/ssr";
import { useRouter } from "next/navigation";
import { useEffect, useState, useSyncExternalStore } from "react";
import { Command, CommandInput, CommandItem, CommandList } from "@/components/ui/command";
import { Dialog, DialogContent, DialogDescription, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { searchProblems, type PaletteResult } from "@/app/palette-search";
import { useChat } from "@/components/chat/ChatProvider";
import { track } from "@/lib/track";

/** Which modifier to print. Same store pattern as Magnetic's pointer check; the platform never changes,
 *  so there is nothing to subscribe to, and the server assumes the commoner of the two. */
const PLACEHOLDER = "Search your WordPress error, e.g. white screen";
const ASK = "Can't find it? Tell an engineer";

const useIsMac = () =>
  useSyncExternalStore(
    () => () => {},
    () => /Mac|iPhone|iPad|iPod/.test(navigator.userAgent),
    () => false,
  );

/**
 * The header asks the visitor what their site is doing, from any page, without making them learn the
 * nav. Same matcher as the home finder and the booking flow, so what they type resolves to something
 * bookable. The last result is always a way to a person (home redesign row 2), so no search ends in a
 * dead end. Under 768px the trigger is the icon alone, which is the search icon the redesign asks for.
 */
export function CommandPalette() {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  // Results are tagged with the query they answer: a stale or in-flight answer simply never matches `query`.
  const [found, setFound] = useState<{ q: string; items: PaletteResult[]; failed?: boolean } | null>(null);
  const mac = useIsMac();
  const router = useRouter();
  const openChat = useChat();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key.toLowerCase() === "k" && (e.metaKey || e.ctrlKey)) {
        // Another dialog (the mega menu) owns focus: do not stack a second trap on top of it,
        // and leave the browser's own shortcut alone when ours is ignored.
        if (!open && document.querySelector('[role="dialog"]')) return;
        e.preventDefault();
        setOpen(!open);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  // Ranking happens on the server (matchProblem); cmdk's own substring filter would fight it, hence
  // shouldFilter={false} below. Debounced for typing, immediate for the empty query shown on open.
  useEffect(() => {
    if (!open) return;
    let live = true;
    const t = setTimeout(() => {
      searchProblems(query)
        .then((items) => live && setFound({ q: query, items }))
        // A dropped request lands on the empty state, which still offers chat and the check.
        .catch(() => live && setFound({ q: query, items: [], failed: true }));
    }, query.trim() ? 150 : 0);
    return () => {
      live = false;
      clearTimeout(t);
    };
  }, [open, query]);

  const shown = found?.q === query ? found.items : null;

  const ask = () => {
    setOpen(false);
    openChat("palette");
  };

  // Missing guides show up as searches that found nothing. Fires once the visitor stops typing
  // (800ms after the zero-result response arrived); a failed request is not a no-match.
  const noMatch = shown?.length === 0 && !found?.failed && query.trim() !== "";
  useEffect(() => {
    if (!noMatch) return;
    const t = setTimeout(() => track("problem_search", { query: query.slice(0, 200) }), 800);
    return () => clearTimeout(t);
  }, [noMatch, query]);

  const go = (p: PaletteResult) => {
    track("problem_search", { query: query.slice(0, 200) });
    setOpen(false);
    setQuery("");
    router.push(p.href);
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      {/* No aria-label. It carried one reading "What is it doing?", which is also the visible label
          from lg up, and a name that merely repeats the visible text is what trips WCAG 2.5.3 Label
          in Name: the name has to contain what is on screen, and axe reported the mismatch on every
          page of the site. Naming the button from its own contents makes that true by construction.
          The label was there for a real reason, though: below lg the span is display:none and the
          button is the icon alone, so it would have had no name at all. The sr-only copy is that
          case, and only that case. */}
      <DialogTrigger className="inline-flex min-h-11 min-w-11 cursor-pointer items-center justify-center gap-2.5 rounded-[14px] border border-line-strong bg-surface px-3 text-muted transition-colors duration-200 hover:text-text min-[900px]:max-w-[440px] min-[900px]:min-w-0 min-[900px]:flex-1 min-[900px]:justify-start min-[900px]:px-3.5">
        <MagnifyingGlassIcon weight="duotone" className="size-4 shrink-0" aria-hidden />
        {/* Reads as the mockup's search field from 900px: the placeholder is the button's text. */}
        <span className="sr-only min-[900px]:not-sr-only min-[900px]:flex-1 min-[900px]:truncate min-[900px]:text-left">{PLACEHOLDER}</span>
        {mac !== null && (
          <kbd aria-hidden className="hidden shrink-0 rounded-[14px] border border-line px-1.5 py-0.5 font-sans text-xs min-[1180px]:inline">
            {mac ? "⌘K" : "Ctrl K"}
          </kbd>
        )}
      </DialogTrigger>

      <DialogContent showCloseButton={false} animateEntrance={false} className="p-0">
        <DialogTitle className="sr-only">Find your problem</DialogTitle>
        <DialogDescription className="sr-only">
          Type what your site is doing. Results are the guides and fixes that match.
        </DialogDescription>
        <Command shouldFilter={false} loop>
          <CommandInput
            value={query}
            onValueChange={setQuery}
            placeholder={PLACEHOLDER}
            aria-label={PLACEHOLDER}
          />
          <CommandList>
            {shown !== null && shown.length === 0 && (
              <p className="px-4 pt-6 pb-2 text-center text-sm text-muted">
                {found?.failed
                  ? "Search did not load. An engineer can still help."
                  : "Nothing matches that yet. Try the words your site is showing you, or ask us below."}
              </p>
            )}
            {shown?.map((p) => (
              <CommandItem key={p.key} value={p.key} onSelect={() => go(p)}>
                <span className="flex-1">{p.title}</span>
                <span className="shrink-0 text-xs text-muted">{p.category}</span>
              </CommandItem>
            ))}
            {/* Always last, whatever the query found. */}
            {shown !== null && (
              <CommandItem value="ask-an-engineer" onSelect={ask} className="border-t border-line font-semibold">
                <ChatCircleTextIcon weight="duotone" className="size-5 shrink-0 text-accent-text" aria-hidden />
                <span className="flex-1">{ASK}</span>
              </CommandItem>
            )}
          </CommandList>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

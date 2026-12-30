"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence, MotionConfig } from "framer-motion";
import { Github, Info, ExternalLink, KeyRound } from "lucide-react";
import { ThemeSwitcher } from "@/components/theme-switcher";
import { CollectionsDrawer } from "@/components/collections-drawer";
import { Modal } from "@/components/modal";
import { ReasonCard } from "@/components/reason-card";
import { Button } from "@/components/ui/button";
import { GridBackground } from "@/components/ui/grid-background";
import { toast } from "sonner";
import { useHotkeys } from "react-hotkeys-hook";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

export default function Home() {
  const [showAbout, setShowAbout] = useState(false);
  const [showKeyboardShortcuts, setShowKeyboardShortcuts] = useState(false);

  useHotkeys('q', () => setShowKeyboardShortcuts(prev => !prev));

  useEffect(() => {
    const hasSeenTip = localStorage.getItem('nahm-seen-kbd-tip');
    if (!hasSeenTip) {
      setTimeout(() => {
        toast.info("Pro tip: Press q for keyboard shortcuts", {
          duration: 5000,
        });
        localStorage.setItem('nahm-seen-kbd-tip', 'true');
      }, 3000);
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <TooltipProvider delayDuration={300}>
        <GridBackground />

        <div className="relative min-h-screen flex flex-col items-center justify-center">
          {/* Header controls */}
          <div className="absolute top-5 right-5 z-20 flex items-center gap-3">
            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 rounded-full text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                  onClick={() => setShowKeyboardShortcuts(true)}
                >
                  <KeyRound className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                Keyboard shortcuts
              </TooltipContent>
            </Tooltip>

            <Tooltip>
              <TooltipTrigger asChild>
                <Button
                  size="icon"
                  variant="ghost"
                  className="h-8 w-8 rounded-full text-zinc-500 hover:text-zinc-800 dark:text-zinc-400 dark:hover:text-zinc-200"
                  onClick={() => setShowAbout(true)}
                >
                  <Info className="h-4 w-4" />
                </Button>
              </TooltipTrigger>
              <TooltipContent>
                About NahMachine
              </TooltipContent>
            </Tooltip>

            <ThemeSwitcher />
          </div>

          {/* Main content */}
          <main className="w-full max-w-md px-5 flex flex-col items-center justify-center space-y-8">
            {/* Title */}
            <motion.h1
              className="text-3xl font-medium tracking-tight"
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, type: "spring" }}
            >
              nah<span className="text-blue-500">.</span>machine
            </motion.h1>

            {/* Main card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, type: "spring" }}
              className="w-full"
            >
              <ReasonCard />
            </motion.div>
          </main>

          {/* Collections Drawer */}
          <CollectionsDrawer />

          {/* Ultra-minimal footer with links */}
          <footer className="absolute bottom-14 left-0 right-0 text-center">
            <div className="flex items-center justify-center gap-4 mb-2">
              <a
                href="https://github.com/abhisheksharm-3"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300
                         inline-flex items-center gap-1.5 transition-colors hover:scale-105"
              >
                <Github className="h-3 w-3" />
                <span>GitHub</span>
              </a>

              <a
                href="https://abhisheksan.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs text-zinc-400 hover:text-zinc-600 dark:hover:text-zinc-300
                         inline-flex items-center gap-1.5 transition-colors hover:scale-105"
              >
                <ExternalLink className="h-3 w-3" />
                <span>Portfolio</span>
              </a>
            </div>
            <div className="text-xs text-zinc-400">
              © 2025 Abhishek Sharma
            </div>
          </footer>

          {/* Modals */}
          <AnimatePresence>
            {showAbout && (
              <Modal title="About" onClose={() => setShowAbout(false)}>
                <div className="space-y-4 text-sm text-zinc-600 dark:text-zinc-300">
                  <p className="leading-relaxed">
                    NahMachine helps you find creative ways to say &quot;no&quot; to things you don&apos;t want to do.
                  </p>

                  <p className="leading-relaxed">
                    Like or save your favorite excuses to keep them in your collections.
                  </p>

                  <p className="text-xs text-zinc-400">
                    Created by <a
                      href="https://github.com/abhisheksharm-3"
                      className="text-blue-500 hover:underline"
                      target="_blank"
                      rel="noopener noreferrer"
                    >Abhishek Sharma</a>
                  </p>
                </div>
              </Modal>
            )}

            {showKeyboardShortcuts && (
              <Modal title="Keyboard Shortcuts" onClose={() => setShowKeyboardShortcuts(false)}>
                <div className="space-y-2">
                  <ShortcutRow shortcut="R" description="Get new reason" />
                  <ShortcutRow shortcut="L" description="Like/unlike current reason" />
                  <ShortcutRow shortcut="S" description="Save/unsave current reason" />
                  <ShortcutRow shortcut="C" description="Copy to clipboard" />
                  <ShortcutRow shortcut="Q" description="Show this dialog" />
                </div>
              </Modal>
            )}
          </AnimatePresence>
        </div>
      </TooltipProvider>
    </MotionConfig>
  );
}

function ShortcutRow({ shortcut, description }: { shortcut: string; description: string }) {
  return (
    <div className="flex justify-between items-center py-2 border-b border-zinc-100 dark:border-zinc-800 last:border-0">
      <span className="text-sm text-zinc-600 dark:text-zinc-300">{description}</span>
      <kbd className="px-2 py-1 bg-zinc-100 dark:bg-zinc-800 rounded text-xs font-sans">
        {shortcut}
      </kbd>
    </div>
  );
}

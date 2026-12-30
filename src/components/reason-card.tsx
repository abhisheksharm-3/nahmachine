"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { RefreshCcw, Heart, Bookmark, Copy, Share2, Check } from "lucide-react";
import { toast } from "sonner";
import { useHotkeys } from "react-hotkeys-hook";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { pickReason } from "@/lib/reasons";
import { useNahMachineStore } from "@/lib/store";

const SPINNER_MS = 300;

/**
 * Spins briefly, then swaps in a reason different from the one on screen.
 */
async function showNewReason() {
  const { setCurrentReason, setLoading, addToRecentReasons } = useNahMachineStore.getState();

  setLoading(true);
  await new Promise(resolve => setTimeout(resolve, SPINNER_MS));

  const reason = pickReason(useNahMachineStore.getState().currentReason);
  setCurrentReason(reason);
  addToRecentReasons(reason);
  setLoading(false);
}

/**
 * The card showing the current reason, with its buttons and their keyboard shortcuts.
 */
export function ReasonCard() {
  const {
    currentReason,
    isLoading,
    likedReasons,
    savedReasons,
    addToLikedReasons,
    removeFromLikedReasons,
    addToSavedReasons,
    removeFromSavedReasons
  } = useNahMachineStore();

  const [copied, setCopied] = useState(false);

  const isLiked = currentReason && likedReasons.some(reason => reason.text === currentReason);
  const isSaved = currentReason && savedReasons.some(reason => reason.text === currentReason);

  const toggleLike = () => {
    if (!currentReason) return;

    if (isLiked) {
      removeFromLikedReasons(currentReason);
      toast.info("Removed from liked reasons");
    } else {
      addToLikedReasons(currentReason);
      toast.success("Added to liked reasons");
    }
  };

  const toggleSave = () => {
    if (!currentReason) return;

    if (isSaved) {
      removeFromSavedReasons(currentReason);
      toast.info("Removed from saved reasons");
    } else {
      addToSavedReasons(currentReason);
      toast.success("Saved for later");
    }
  };

  const copyToClipboard = async () => {
    if (!currentReason) return;

    try {
      await navigator.clipboard.writeText(currentReason);
      setCopied(true);
      toast.success("Copied to clipboard");

      setTimeout(() => {
        setCopied(false);
      }, 2000);
    } catch (error) {
      console.error("Failed to copy:", error);
      toast.error("Failed to copy to clipboard");
    }
  };

  const shareReason = async () => {
    if (!currentReason) return;

    if (navigator.share) {
      try {
        await navigator.share({
          title: "My Excuse from NahMachine",
          text: currentReason,
          url: window.location.href,
        });
        toast.success("Shared successfully");
      } catch (error: unknown) {
        if (error instanceof Error && error.name !== "AbortError") {
          console.error("Error sharing:", error);
          toast.error("Failed to share");
        }
      }
    } else {
      copyToClipboard();
      toast.info("Share not supported, copied to clipboard instead");
    }
  };

  useHotkeys('r', showNewReason, { enabled: !isLoading });
  useHotkeys('l', toggleLike, { enabled: !isLoading });
  useHotkeys('s', toggleSave, { enabled: !isLoading });
  useHotkeys('c', copyToClipboard, { enabled: !isLoading });

  useEffect(() => {
    showNewReason();
  }, []);

  return (
    <div className="bg-white/70 dark:bg-zinc-900/50 backdrop-blur-md rounded-2xl shadow-sm
                 border border-zinc-100 dark:border-zinc-800/80 overflow-hidden">
      <AnimatePresence mode="wait">
        {isLoading ? (
          <motion.div
            key="loading"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="py-12 px-6 flex items-center justify-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="h-6 w-6 border-2 border-zinc-200 dark:border-zinc-700 border-t-blue-500 rounded-full"
            />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="py-12 px-6"
          >
            <motion.p
              className="text-xl text-center leading-relaxed"
              initial={{ opacity: 0, y: 5 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1, duration: 0.3 }}
            >
              {currentReason}
            </motion.p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="flex items-center justify-between px-6 py-4 border-t border-zinc-100 dark:border-zinc-800/80">
        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={toggleLike}
                disabled={isLoading || !currentReason}
                className={`p-2 rounded-full transition-all ${
                  isLiked
                    ? 'text-rose-500 scale-110'
                    : 'text-zinc-400 hover:text-rose-500 dark:text-zinc-500 dark:hover:text-rose-400'
                }`}
                aria-label={isLiked ? "Unlike" : "Like"}
              >
                <motion.div
                  initial={{ scale: 1 }}
                  animate={isLiked ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <Heart className={`h-4 w-4 ${isLiked ? 'fill-rose-500' : ''}`} />
                </motion.div>
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              {isLiked ? 'Unlike (L)' : 'Like (L)'}
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={toggleSave}
                disabled={isLoading || !currentReason}
                className={`p-2 rounded-full transition-all ${
                  isSaved
                    ? 'text-amber-500 scale-110'
                    : 'text-zinc-400 hover:text-amber-500 dark:text-zinc-500 dark:hover:text-amber-400'
                }`}
                aria-label={isSaved ? "Unsave" : "Save"}
              >
                <motion.div
                  initial={{ scale: 1 }}
                  animate={isSaved ? { scale: [1, 1.2, 1] } : {}}
                  transition={{ duration: 0.3 }}
                >
                  <Bookmark className={`h-4 w-4 ${isSaved ? 'fill-amber-500' : ''}`} />
                </motion.div>
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              {isSaved ? 'Unsave (S)' : 'Save (S)'}
            </TooltipContent>
          </Tooltip>
        </div>

        <div className="flex items-center gap-2">
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={copyToClipboard}
                disabled={isLoading || !currentReason}
                className={`p-2 rounded-full transition-colors ${
                  isLoading || !currentReason
                    ? 'text-zinc-300 dark:text-zinc-700'
                    : copied
                      ? 'text-emerald-500'
                      : 'text-zinc-500 hover:text-emerald-500 dark:text-zinc-400 dark:hover:text-emerald-400'
                }`}
                aria-label="Copy to clipboard"
              >
                <AnimatePresence mode="wait" initial={false}>
                  {copied ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <Check className="h-4 w-4" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="copy"
                      initial={{ scale: 0.8, opacity: 0 }}
                      animate={{ scale: 1, opacity: 1 }}
                      exit={{ scale: 0.8, opacity: 0 }}
                      transition={{ duration: 0.15 }}
                    >
                      <Copy className="h-4 w-4" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              Copy (C)
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={shareReason}
                disabled={isLoading || !currentReason}
                className={`p-2 rounded-full transition-colors ${
                  isLoading || !currentReason
                    ? 'text-zinc-300 dark:text-zinc-700'
                    : 'text-zinc-500 hover:text-indigo-500 dark:text-zinc-400 dark:hover:text-indigo-400'
                }`}
                aria-label="Share"
              >
                <Share2 className="h-4 w-4" />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              Share
            </TooltipContent>
          </Tooltip>

          <Tooltip>
            <TooltipTrigger asChild>
              <button
                onClick={showNewReason}
                disabled={isLoading}
                className="p-2 rounded-full text-zinc-700 dark:text-zinc-300 hover:text-blue-500 dark:hover:text-blue-400 transition-colors"
                aria-label="Get new reason"
              >
                <RefreshCcw className={`h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
              </button>
            </TooltipTrigger>
            <TooltipContent side="bottom">
              New reason (R)
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}

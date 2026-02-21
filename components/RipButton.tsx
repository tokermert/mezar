"use client";

import { useOptimistic, useTransition, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { incrementRipCount } from "@/app/actions";

export function RipButton({
    pageId,
    initialCount,
}: {
    pageId: string;
    initialCount: number;
}) {
    const [serverCount, setServerCount] = useState(initialCount);
    const [roses, setRoses] = useState<{ id: number; offset: number }[]>([]);

    // Optimistic UI updating
    const [optimisticCount, addOptimisticUpdate] = useOptimistic(
        serverCount,
        (state, amount: number) => state + amount
    );

    const [isPending, startTransition] = useTransition();

    const handleClick = () => {
        // Add 1 optimistically immediately
        addOptimisticUpdate(1);

        // Spawn a rose
        const id = Date.now() + Math.random();
        // Random horizontal offset between -15px and 15px
        const offset = Math.floor(Math.random() * 30) - 15;

        setRoses((prev) => [...prev, { id, offset }]);

        // Remove the rose after 1 second
        setTimeout(() => {
            setRoses((prev) => prev.filter((rose) => rose.id !== id));
        }, 1000);

        // Call server action in background
        startTransition(async () => {
            const actualCount = await incrementRipCount(pageId);
            setServerCount(actualCount);
        });
    };

    return (
        <motion.button
            whileTap={{ scale: 0.9, y: 2 }}
            onClick={handleClick}
            disabled={isPending}
            className={`
        group relative flex flex-col items-center gap-1.5 px-4 py-3 rounded-xl
        border transition-colors duration-200 select-none cursor-pointer min-w-[64px]
        disabled:cursor-wait
        border-white/10 bg-white/5 
        hover:border-red-500/40 hover:bg-red-500/10 hover:shadow-[0_0_16px_rgba(239,68,68,0.15)]
      `}
            title="Press #RIP to pay respects"
        >
            {/* Flying Roses */}
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
                <AnimatePresence>
                    {roses.map((rose) => (
                        <motion.div
                            key={rose.id}
                            initial={{ opacity: 1, y: 0, x: rose.offset, scale: 0.5 }}
                            animate={{ opacity: 0, y: -60, x: rose.offset, scale: 1.5 }}
                            exit={{ opacity: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                            className="absolute text-xl"
                        >
                            🌹
                        </motion.div>
                    ))}
                </AnimatePresence>
            </div>

            <span className="text-[11px] font-bold tracking-widest transition-colors duration-200 text-white/40 group-hover:text-red-400 relative z-10">
                #RIP
            </span>
            <span
                className={`text-xs font-mono leading-none transition-colors duration-200 relative z-10 ${optimisticCount > 0 ? "text-white/50" : "text-white/20"
                    }`}
            >
                {optimisticCount > 0 ? optimisticCount.toLocaleString() : "0"}
            </span>
        </motion.button>
    );
}

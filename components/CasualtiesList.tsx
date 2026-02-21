"use client";

import { RipButton } from "@/components/RipButton";
import type { Casualty } from "@/lib/notion";

function CasualtyCard({ casualty }: { casualty: Casualty }) {
    const formattedDate = casualty.date
        ? new Date(casualty.date).toLocaleDateString("en-US", {
            month: "short",
            year: "numeric",
        })
        : null;

    return (
        <div className="group relative overflow-hidden rounded-2xl border border-white/8 bg-neutral-900/80 backdrop-blur-sm transition-all duration-300 hover:border-white/16 hover:shadow-xl hover:shadow-black/40">
            {/* gradient overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-white/[0.03] to-transparent" />
            {/* top red accent on hover */}
            <div className="absolute top-0 left-6 right-6 h-px bg-gradient-to-r from-transparent via-red-500/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

            <div className="relative flex items-center gap-5 p-5 sm:p-6">
                {/* Cross icon */}
                <div className="flex-shrink-0 flex items-center justify-center w-11 h-11 rounded-xl bg-neutral-800 border border-white/8 text-xl select-none">
                    ✝
                </div>

                {/* Main content */}
                <div className="flex-1 min-w-0 text-left">
                    {/* Date */}
                    {formattedDate && (
                        <p className="text-[11px] font-mono text-neutral-500 mb-1.5 uppercase tracking-widest text-center sm:text-left">
                            {formattedDate}
                        </p>
                    )}

                    {/* Killer 🔪 Cooked — hero line */}
                    <div className="flex flex-wrap items-center justify-center sm:justify-start gap-x-2 gap-y-1 mb-2">
                        <span className="text-lg sm:text-xl font-bold text-red-400 leading-tight">
                            {casualty.killer || "Unknown"}
                        </span>
                        <span className="text-sm select-none opacity-80">🔪</span>
                        <span className="text-lg sm:text-xl font-bold text-white leading-tight line-through decoration-red-500/60 decoration-2">
                            {casualty.cooked || "Unknown"}
                        </span>
                    </div>

                    {/* Reason */}
                    {casualty.reason && (
                        <p className="text-[13px] text-neutral-400 leading-relaxed pl-3 border-l-2 border-white/10 text-left">
                            <span className="text-neutral-500 font-mono text-[11px] uppercase tracking-widest mr-1">Reason:</span>
                            {casualty.reason}
                        </p>
                    )}
                </div>

                {/* #RIP Button */}
                <div className="flex-shrink-0 self-center">
                    <RipButton pageId={casualty.id} initialCount={casualty.guller} />
                </div>
            </div>
        </div>
    );
}

// ---- List (Client Root) ----

export function CasualtiesList({ casualties }: { casualties: Casualty[] }) {
    const totalRips = casualties.reduce((sum, c) => sum + c.guller, 0);

    return (
        <>
            {totalRips > 0 && (
                <div className="mt-5 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/8 text-xs font-mono text-neutral-400">
                    <span className="text-red-400">♥</span>
                    {totalRips.toLocaleString()} kişi saygı duruşuna geçti
                </div>
            )}

            {/* Divider */}
            <div className="flex items-center gap-3 mb-6 mt-14">
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
                <span className="text-[11px] font-mono uppercase tracking-widest text-neutral-600">
                    {casualties.length} vaka onaylandı
                </span>
                <div className="flex-1 h-px bg-gradient-to-r from-transparent via-white/8 to-transparent" />
            </div>

            {casualties.length === 0 ? (
                <p className="text-center text-neutral-600 font-mono text-sm py-8">
                    Bugün kayıp yok. Darısı yarına.
                </p>
            ) : (
                <div className="flex flex-col gap-4">
                    {casualties.map((c) => (
                        <CasualtyCard key={c.id} casualty={c} />
                    ))}
                </div>
            )}
        </>
    );
}

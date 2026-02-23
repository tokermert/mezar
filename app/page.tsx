import { getCasualties } from "@/lib/notion";
import { CasualtiesList } from "@/components/CasualtiesList";

export const dynamic = "force-dynamic"; // always fetch fresh from Notion

export default async function Home() {
  const casualties = await getCasualties();

  return (
    <div className="min-h-screen bg-neutral-950 text-white">
      {/* Background noise texture */}
      <div
        className="pointer-events-none fixed inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)'/%3E%3C/svg%3E")`,
          backgroundSize: "128px 128px",
        }}
      />

      {/* Ambient glow blobs */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-[600px] h-[600px] rounded-full bg-red-500/[0.04] blur-3xl" />
        <div className="absolute -bottom-40 -left-40 w-[500px] h-[500px] rounded-full bg-purple-500/[0.04] blur-3xl" />
      </div>

      {/* Main content */}
      <main className="relative mx-auto max-w-2xl px-4 py-20">
        {/* Header */}
        <header className="mb-2 text-center">
          {/* Version Chip */}
          <div className="mb-8 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-gradient-to-r from-red-500/10 to-orange-500/10 border border-red-500/20 text-[11px] font-mono text-red-400 uppercase tracking-widest">
            Cooked v1.0
          </div>

          {/* Live blinker */}
          <div className="flex items-center justify-center gap-2 mb-6">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-red-500" />
            </span>
            <span className="text-xs font-mono uppercase tracking-[0.2em] text-neutral-500">
              Haftalık güncellenir.
            </span>
          </div>

          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight mb-3">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-400 to-rose-600">
              Bittim,
            </span>{" "}
            <span className="text-white">gözün aydın...</span>
          </h1>
          <p className="text-neutral-500 text-sm max-w-sm mx-auto leading-relaxed">
            Bugünün fişi çekilen, can çekişen veya biten teknolojileri ve meslekleri. Saygı duruşu için{" "}
            <kbd className="inline-block px-1.5 py-0.5 rounded border border-white/10 bg-white/5 font-mono text-xs text-neutral-400">
              #RIP
            </kbd>
            'e bas.
          </p>

          {/* CasualtiesList renders the counter + cards (client) */}
          <CasualtiesList casualties={casualties} />
        </header>

        {/* Footer */}
        <footer className="mt-20 text-center text-[11px] font-mono text-neutral-700 tracking-widest uppercase mb-16">
          Huzur içinde deprecated olsunlar.
        </footer>
      </main>

      {/* Watermark */}
      <div className="site-watermark">
        <span className="rip-icon">🪦</span>
        <span className="watermark-text">
          BUILD BY{" "}
          <a
            href="https://merttoker.com/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-red-400 transition-colors"
          >
            @MERTOKER
          </a>
        </span>
      </div>
    </div>
  );
}

/**
 * Fixed, GPU-friendly animated backdrop: deep base, slow-drifting violet/cyan
 * gradient blobs, a faint grid, and a film-grain noise overlay.
 */
export function AmbientBackground() {
  return (
    <>
      <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-background">
        {/* faint neural grid */}
        <div
          className="absolute inset-0 opacity-[0.18]"
          style={{
            backgroundImage:
              "linear-gradient(rgba(255,255,255,0.04) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.04) 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage: "radial-gradient(ellipse 80% 60% at 50% 0%, #000 35%, transparent 80%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 80% 60% at 50% 0%, #000 35%, transparent 80%)",
          }}
        />

        {/* drifting gradient blobs */}
        <div className="absolute -left-32 top-[-10%] h-[40rem] w-[40rem] rounded-full bg-violet/20 blur-[140px] animate-blob-1" />
        <div className="absolute right-[-10%] top-[10%] h-[34rem] w-[34rem] rounded-full bg-cyan/10 blur-[150px] animate-blob-2" />
        <div className="absolute bottom-[-10%] left-1/3 h-[36rem] w-[36rem] rounded-full bg-violet/10 blur-[150px] animate-blob-2" />

        {/* bottom fade to base so content sits on solid black */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-background/40 to-background" />
      </div>

      <div className="noise-overlay" aria-hidden />
    </>
  );
}

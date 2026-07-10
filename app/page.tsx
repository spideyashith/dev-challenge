import ObsessionTracker from "./components/ObsessionTracker";

export default function Home() {
  return (
    <div className="app-container">
      {/* Header */}
      <header className="py-8">
        <h1 className="main-title">
          <span>🔥</span> Obsession Tracker
        </h1>
        <p className="main-subtitle">
          How obsessed were you today? AI passion analysis & grind streak tracker.
        </p>
      </header>

      {/* Main dashboard content */}
      <ObsessionTracker />

      {/* Footer */}
      <footer className="mt-16 py-8 border-t border-white/[0.04] text-center text-xs text-neutral-600 font-mono">
        <p>Built for DEV Weekend Challenge — Passion Edition</p>
        <p className="mt-1">Powered by Google Gemini API & Next.js</p>
      </footer>
    </div>
  );
}

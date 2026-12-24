export default function Loading() {
  return (
    <div
      role="status"
      aria-label="Loading portfolio"
      className="flex min-h-screen items-center justify-center bg-[var(--bg-primary)]"
    >
      <div className="flex flex-col items-center gap-3">
        <div className="h-10 w-10 animate-spin rounded-full border-2 border-[#163B65]/20 border-t-[#12A879]" />
        <p className="text-xs font-medium text-[var(--text-secondary)]">
          Loading portfolio...
        </p>
      </div>
    </div>
  );
}

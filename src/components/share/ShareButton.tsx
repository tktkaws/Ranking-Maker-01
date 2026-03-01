"use client";

interface Props {
  onShare: () => void;
  canNativeShare: boolean;
  isSharing: boolean;
}

export function ShareButton({ onShare, canNativeShare, isSharing }: Props) {
  if (!canNativeShare) return null;

  return (
    <button
      onClick={onShare}
      disabled={isSharing}
      className="flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 text-sm font-medium text-white hover:bg-indigo-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
    >
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path d="M6 9.5l4-3M6 6.5l4 3M12 4a2 2 0 11-4 0 2 2 0 014 0zM6 8a2 2 0 11-4 0 2 2 0 014 0zM12 12a2 2 0 11-4 0 2 2 0 014 0z" stroke="currentColor" strokeWidth="1.5" />
      </svg>
      {isSharing ? "シェア中..." : "シェア"}
    </button>
  );
}

"use client";

interface Props {
  title: string;
}

export function XShareButton({ title }: Props) {
  const xShareUrl = `https://x.com/intent/tweet?text=${encodeURIComponent(
    `${title}\n#RankingMaker`
  )}`;

  return (
    <a
      href={xShareUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="flex items-center justify-center gap-2 rounded-xl bg-black px-5 py-3 text-sm font-medium text-white hover:bg-gray-800 transition-colors"
    >
      <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
      X でシェア
    </a>
  );
}

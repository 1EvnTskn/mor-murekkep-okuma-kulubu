interface SocialIconsProps {
  instagramUrl?: string;
  oneKUrl?: string;
}

export function SocialIcons({ instagramUrl, oneKUrl }: SocialIconsProps) {
  if (!instagramUrl && !oneKUrl) return null;

  const linkClass =
    "flex h-10 w-10 items-center justify-center rounded-md border border-lila/60 bg-mor-50 text-mor-700 transition-colors hover:border-mor/30 hover:bg-mor/10 hover:text-mor";

  return (
    <div className="flex items-center gap-1.5">
      {instagramUrl && (
        <a
          href={instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram"
          className={linkClass}
        >
          <InstagramIcon />
        </a>
      )}
      {oneKUrl && (
        <a
          href={oneKUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="1000Kitap"
          className={`${linkClass} min-w-10 px-2 font-sans text-sm font-bold tracking-tight`}
        >
          1K
        </a>
      )}
    </div>
  );
}

function InstagramIcon() {
  return (
    <svg
      width="20"
      height="20"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      aria-hidden="true"
    >
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none" />
    </svg>
  );
}

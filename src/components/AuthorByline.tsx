interface AuthorBylineProps {
  author: string;
  date: string;
  prefix?: string;
}

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 0) return "NK";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

export default function AuthorByline({
  author,
  date,
  prefix = "",
}: AuthorBylineProps) {
  const initials = getInitials(author);

  return (
    <div className="flex items-center gap-2.5 text-xs text-muted">
      <span
        aria-hidden="true"
        className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-sage/60 text-[11px] font-bold tracking-wide text-forest"
      >
        {initials}
      </span>
      <span className="font-medium text-ink">
        {prefix ? `${prefix} ${author}` : author}
      </span>
      <span aria-hidden="true">•</span>
      <time dateTime={date}>{date}</time>
    </div>
  );
}

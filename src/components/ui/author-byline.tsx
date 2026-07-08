interface AuthorBylineProps {
  name: string;
  role: string;
  initials?: string;
  date?: string;
}

export function AuthorByline({ name, role, initials, date }: AuthorBylineProps) {
  const displayInitials = initials || name.split(" ").map((n) => n[0]).join("").slice(0, 2);

  return (
    <div className="flex items-center gap-3 my-8">
      <div className="h-10 w-10 rounded-full bg-stone flex items-center justify-center">
        <span className="text-sm font-medium text-charcoal">{displayInitials}</span>
      </div>
      <div>
        <p className="text-sm font-medium text-charcoal">{name}</p>
        <p className="text-xs text-warm-gray">{role}</p>
        {date && <p className="text-xs text-pale-ash">{date}</p>}
      </div>
    </div>
  );
}
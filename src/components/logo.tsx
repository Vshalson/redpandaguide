import Link from "next/link";
import Image from "next/image";

export function Logo() {
  return (
    <Link href="/" className="flex items-center gap-2 shrink-0">
      <Image
        src="/images/logo/logo-120.webp"
        alt="Red Panda Guide logo"
        width={28}
        height={28}
        className="h-7 w-7 rounded-sm"
        priority
      />
      <span className="hidden sm:inline text-sm font-medium tracking-tight text-charcoal">
        redpandaguide
      </span>
    </Link>
  );
}

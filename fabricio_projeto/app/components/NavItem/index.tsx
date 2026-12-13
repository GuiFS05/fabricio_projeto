import Link from "next/link"

export interface NavItemInterface {
    url: string;
    label: string;
    isActive?: boolean;
}

export default function NavItem({ url, label, isActive }: NavItemInterface) {
  return (
    <li>
      <Link
        href={url}
        className={`px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 ${
          isActive
            ? "bg-emerald-500/15 text-emerald-400 border border-emerald-500/30"
            : "text-zinc-400 hover:text-white hover:bg-zinc-800/70"
        }`}
      >
        {label}
      </Link>
    </li>
  );
}
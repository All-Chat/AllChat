import Link from "next/link";

export type Product = "allchat" | "gmb";

/** Switch between AllChat (/docs, /pricing) and AllChat GMB (/docs/gmb, /pricing/gmb). */
export function ProductSwitch({ base, current }: { base: "/docs" | "/pricing"; current: Product }) {
  const items = [
    { key: "allchat", name: "AllChat", href: base, on: "bg-[#075e54] text-white" },
    { key: "gmb", name: "AllChat GMB", href: `${base}/gmb`, on: "bg-[#67599c] text-white" },
  ];
  return (
    <nav aria-label="Choose a product" className="mx-auto inline-flex rounded-full border border-black/[0.08] bg-white p-1.5 shadow-sm">
      {items.map((p) => (
        <Link
          key={p.key}
          href={p.href}
          aria-current={p.key === current ? "page" : undefined}
          className={`rounded-full px-5 py-2.5 text-[15px] font-semibold transition-colors sm:px-7 ${p.key === current ? p.on : "text-[#4b6358] hover:text-[#06231a]"}`}
        >
          {p.name}
        </Link>
      ))}
    </nav>
  );
}

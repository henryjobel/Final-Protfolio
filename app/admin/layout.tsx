"use client";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";

const navItems = [
  { href: "/admin/dashboard", label: "Dashboard", icon: "▦" },
  { href: "/admin/projects", label: "Projects", icon: "◈" },
  { href: "/admin/blogs", label: "Blogs", icon: "✎" },
  { href: "/admin/reviews", label: "Reviews", icon: "★" },
  { href: "/admin/settings", label: "Settings", icon: "⚙" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();

  if (pathname === "/admin/login") {
    return <>{children}</>;
  }

  async function handleLogout() {
    await fetch("/api/admin/auth/logout", { method: "POST" });
    router.push("/admin/login");
  }

  return (
    <div className="flex min-h-screen bg-[#0E1016]">
      {/* Sidebar */}
      <aside className="fixed flex h-full w-64 flex-col border-r border-[#2a2d3a] bg-[#1a1d27]">
        <div className="border-b border-[#2a2d3a] p-6">
          <Link
            href="/"
            className="text-lg font-bold text-[#e4ded7] hover:opacity-80"
          >
            ← Henry Jobel
          </Link>
          <p className="mt-1 text-xs text-[#e4ded7]/40">Admin Panel</p>
        </div>

        <nav className="flex-1 space-y-1 p-4">
          {navItems.map((item) => {
            const isActive = pathname?.startsWith(item.href) ?? false;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-all ${
                  isActive
                    ? "bg-[#e4ded7] text-[#0E1016]"
                    : "text-[#e4ded7]/60 hover:bg-[#e4ded7]/10 hover:text-[#e4ded7]"
                }`}
              >
                <span className="text-base">{item.icon}</span>
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-[#2a2d3a] p-4">
          <button
            onClick={handleLogout}
            className="w-full rounded-lg px-4 py-3 text-left text-sm font-medium text-red-400 transition hover:bg-red-400/10"
          >
            ⎋ Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="ml-64 min-h-screen flex-1 p-8">{children}</main>
    </div>
  );
}

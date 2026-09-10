import Image from "next/image";
import Link from "next/link";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-surface-container-low flex flex-col">
      {/* Top Bar */}
      <header className="w-full px-6 py-4 flex items-center justify-between max-w-[1400px] mx-auto">
        <Link href="/" className="flex items-center">
          <Image
            src="/images/logo-rectangle.webp"
            alt="GenAlpha EdTech"
            width={130}
            height={36}
            className="h-7 w-auto"
            priority
          />
        </Link>
        <Link
          href="/"
          className="text-sm text-on-surface-variant hover:text-brand-blue transition-colors font-medium"
        >
          ← Back to site
        </Link>
      </header>

      {/* Main */}
      <main className="flex-1 flex items-center justify-center px-4 py-10">
        {children}
      </main>

      {/* Footer */}
      <footer className="text-center py-4 text-xs text-on-surface-variant">
        © {new Date().getFullYear()} GenAlpha EdTech Solution Ltd
      </footer>
    </div>
  );
}

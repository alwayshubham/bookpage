// app/components/footer.tsx
import Link from "next/link";
import { Linkedin } from "lucide-react";

export default function Footer() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-slate-50 py-10">
      <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Brand + Mission */}
        <div>
          <h2 className="text-lg font-bold text-slate-900">
            Breaking the Monopoly
          </h2>
          <p className="mt-2 text-sm text-slate-600">
            A movement toward transparency and affordable healthcare — inspired
            by the book by Douglas Muhlbauer.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-2">
            Quick Links
          </h3>
          <ul className="space-y-1 text-sm text-slate-700">
            <li><Link href="/" className="hover:underline">Home</Link></li>
            <li><Link href="/about" className="hover:underline">About</Link></li>
            <li><Link href="/book" className="hover:underline">Book</Link></li>
            <li><Link href="/blog" className="hover:underline">Blog</Link></li>
            <li><Link href="/contact" className="hover:underline">Contact</Link></li>
          </ul>
        </div>

        {/* Social / Contact */}
        <div>
          <h3 className="text-sm font-semibold text-slate-900 mb-2">
            Connect
          </h3>
          <div className="flex items-center gap-3">
            <Link
              href="https://www.linkedin.com/in/your-profile"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-slate-700 hover:text-slate-900"
            >
              <Linkedin className="w-4 h-4" /> LinkedIn
            </Link>
          </div>
          <p className="mt-3 text-xs text-slate-500">
            © {new Date().getFullYear()} Douglas Muhlbauer. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

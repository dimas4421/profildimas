const footerLinks = [
  { label: "Beranda", href: "#beranda" },
  { label: "Tentang", href: "#tentang" },
  { label: "Keahlian", href: "#keahlian" },
  { label: "Proyek", href: "#proyek" },
  { label: "Kontak", href: "#kontak" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Brand */}
          <div className="flex items-center gap-4">
            <span className="text-lg font-serif font-bold text-gray-900">
              Dimas<span className="text-accent">.</span>
            </span>
            <span className="hidden sm:block w-[1px] h-4 bg-gray-200" />
            <span className="text-sm text-gray-400">
              Network Engineer
            </span>
          </div>

          {/* Links */}
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {footerLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-sm text-gray-400 hover:text-accent transition-colors duration-200"
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-8 pt-8 border-t border-gray-50 text-center">
          <p className="text-xs text-gray-300">
            © {new Date().getFullYear()} Dimas Alfiyanto. Dibuat dengan dedikasi.
          </p>
        </div>
      </div>
    </footer>
  );
}
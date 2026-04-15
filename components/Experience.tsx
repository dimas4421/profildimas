import ScrollReveal from "./ScrollReveal";

// 🔧 GANTI data pengalaman di bawah ini dengan data asli Anda
const experiences = [
  {
    role: "Network Engineer Intern",
    company: "PT. Contoh Perusahaan",
    period: "Jan 2024 – Jun 2024",
    description:
      "Mengelola infrastruktur jaringan perusahaan, melakukan troubleshooting gangguan, dan mengoptimasi performa jaringan untuk mendukung operasional bisnis sehari-hari.",
  },
  {
    role: "IT Support",
    company: "Universitas Contoh",
    period: "Agu 2022 – Des 2023",
    description:
      "Menangani permasalahan teknis jaringan kampus, mengelola server dan access point, serta memberikan dukungan teknis kepada civitas akademika.",
  },
  {
    role: "Freelance Web Developer",
    company: "Self-Employed",
    period: "2021 – Sekarang",
    description:
      "Mengembangkan aplikasi web menggunakan PHP dan React untuk berbagai klien, mulai dari sistem informasi hingga landing page bisnis.",
  },
];

export default function Experience() {
  return (
    <section id="pengalaman" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent justify-center">
            <span className="w-6 h-[1px] bg-accent" />
            Pengalaman
            <span className="w-6 h-[1px] bg-accent" />
          </span>
          <h2 className="mt-5 text-3xl sm:text-4xl font-serif font-bold tracking-tight">
            Perjalanan Karir
          </h2>
        </ScrollReveal>

        {/* Timeline */}
        <div className="mt-16 max-w-3xl mx-auto">
          {experiences.map((exp, i) => (
            <ScrollReveal key={exp.role} delay={i * 120}>
              <div className="relative pl-10 pb-12 last:pb-0">
                {/* Vertical line */}
                <div className="absolute left-[7px] top-3 bottom-0 w-[2px] bg-gray-100 last:hidden" />

                {/* Dot */}
                <div className="absolute left-0 top-1.5 w-[16px] h-[16px] rounded-full bg-white border-2 border-accent" />

                <span className="text-xs font-semibold text-accent tracking-wider uppercase">
                  {exp.period}
                </span>
                <h3 className="mt-2 text-lg font-semibold text-gray-900">
                  {exp.role}
                </h3>
                <p className="text-sm text-gray-400 mt-0.5">{exp.company}</p>
                <p className="mt-3 text-gray-500 leading-relaxed text-[15px]">
                  {exp.description}
                </p>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
import ScrollReveal from "./ScrollReveal";

// 🔧 GANTI data proyek di bawah ini dengan data asli Anda
const projects = [
  {
    title: "Sistem Monitoring Jaringan",
    description:
      "Aplikasi berbasis web untuk memantau performa dan status perangkat jaringan secara real-time dengan notifikasi otomatis.",
    tags: ["PHP", "React", "Network"],
  },
  {
    title: "Automasi Konfigurasi Router",
    description:
      "Script Python untuk otomatisasi konfigurasi dan deployment perangkat jaringan enterprise secara batch.",
    tags: ["Python", "Networking"],
  },
  {
    title: "Dashboard Analitik IT",
    description:
      "Dashboard interaktif untuk visualisasi data performa infrastruktur IT dan metrik aplikasi secara komprehensif.",
    tags: ["React", "PHP", "API"],
  },
];

export default function Projects() {
  return (
    <section id="proyek" className="py-24 lg:py-32 bg-gray-50/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent justify-center">
            <span className="w-6 h-[1px] bg-accent" />
            Portfolio
            <span className="w-6 h-[1px] bg-accent" />
          </span>
          <h2 className="mt-5 text-3xl sm:text-4xl font-serif font-bold tracking-tight">
            Proyek Terbaru
          </h2>
          <p className="mt-4 text-gray-400">
            Beberapa proyek yang telah saya kerjakan dalam bidang pemrograman
            dan infrastruktur jaringan.
          </p>
        </ScrollReveal>

        {/* Grid */}
        <div className="mt-16 grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, i) => (
            <ScrollReveal key={project.title} delay={i * 100}>
              <div className="bg-white rounded-2xl overflow-hidden border border-gray-100 hover:shadow-xl hover:shadow-gray-200/50 transition-all duration-500 group h-full flex flex-col">
                {/* Placeholder Image Area */}
                <div className="h-48 bg-gradient-to-br from-gray-50 to-gray-100 flex items-center justify-center relative overflow-hidden">
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,#e5e5e5_1px,transparent_1px),linear-gradient(to_bottom,#e5e5e5_1px,transparent_1px)] bg-[size:2rem_2rem] opacity-50 group-hover:opacity-30 transition-opacity duration-500" />
                  <div className="relative w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                    <svg
                      className="w-7 h-7 text-accent"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={1.5}
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M2.25 15.75l5.159-5.159a2.25 2.25 0 013.182 0l5.159 5.159m-1.5-1.5l1.409-1.409a2.25 2.25 0 013.182 0l2.909 2.909M3.75 21h16.5A2.25 2.25 0 0022.5 18.75V5.25A2.25 2.25 0 0020.25 3H3.75A2.25 2.25 0 001.5 5.25v13.5A2.25 2.25 0 003.75 21z"
                      />
                    </svg>
                  </div>
                </div>

                {/* Content */}
                <div className="p-7 flex flex-col flex-1">
                  <h3 className="text-lg font-semibold text-gray-900">
                    {project.title}
                  </h3>
                  <p className="mt-3 text-sm text-gray-400 leading-relaxed flex-1">
                    {project.description}
                  </p>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-3 py-1.5 bg-accent-50 text-accent-700 rounded-full font-semibold tracking-wide uppercase"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </ScrollReveal>
          ))}
        </div>
      </div>
    </section>
  );
}
import ScrollReveal from "./ScrollReveal";

const stats = [
  { label: "Tahun Pengalaman", value: "3+" },
  { label: "Proyek Selesai", value: "10+" },
  { label: "Teknologi Dikuasai", value: "5+" },
];

export default function About() {
  return (
    <section id="tentang" className="py-24 lg:py-32 bg-gray-50/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid lg:grid-cols-5 gap-16 items-center">
          {/* Avatar Placeholder */}
          <ScrollReveal className="lg:col-span-2 flex justify-center">
            <div className="relative">
              <div className="w-56 h-56 sm:w-64 sm:h-64 rounded-2xl bg-white border border-gray-100 shadow-sm flex items-center justify-center">
                <span className="text-6xl sm:text-7xl font-serif font-bold text-accent">
                  DA
                </span>
              </div>
              {/* Decorative offset box */}
              <div className="absolute -bottom-3 -right-3 w-56 h-56 sm:w-64 sm:h-64 rounded-2xl border border-accent/15 -z-10" />
              {/* Small accent dot */}
              <div className="absolute -top-2 -left-2 w-5 h-5 rounded-full bg-accent" />
            </div>
          </ScrollReveal>

          {/* Content */}
          <div className="lg:col-span-3">
            <ScrollReveal>
              <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent">
                <span className="w-6 h-[1px] bg-accent" />
                Tentang Saya
              </span>
            </ScrollReveal>

            <ScrollReveal delay={100}>
              <h2 className="mt-5 text-3xl sm:text-4xl font-serif font-bold tracking-tight text-gray-900">
                Membangun Ekosistem IT
                <br />
                <span className="text-accent">yang Stabil &amp; Efisien</span>
              </h2>
            </ScrollReveal>

            <ScrollReveal delay={200}>
              <p className="mt-6 text-gray-500 leading-[1.8]">
                Sebagai mahasiswa tingkat akhir Teknologi Informasi dengan
                pengalaman praktis di dunia kerja, saya memiliki spesialisasi
                dalam analisis program dan manajemen infrastruktur jaringan. Saya
                berfokus pada pengujian logika aplikasi untuk memastikan
                skalabilitas, sekaligus memastikan performa jaringan tetap
                optimal dan aman.
              </p>
            </ScrollReveal>

            <ScrollReveal delay={300}>
              <p className="mt-4 text-gray-500 leading-[1.8]">
                Dengan kombinasi kemampuan troubleshooting yang cepat dan
                pemahaman mendalam tentang siklus pengembangan sistem, saya
                berkomitmen untuk membangun ekosistem IT yang stabil dan efisien.
              </p>
            </ScrollReveal>

            {/* Stats */}
            <ScrollReveal delay={400}>
              <div className="mt-10 grid grid-cols-3 gap-8">
                {stats.map((stat) => (
                  <div key={stat.label}>
                    <div className="text-3xl sm:text-4xl font-serif font-bold text-accent">
                      {stat.value}
                    </div>
                    <div className="mt-1 text-xs sm:text-sm text-gray-400 leading-snug">
                      {stat.label}
                    </div>
                  </div>
                ))}
              </div>
            </ScrollReveal>
          </div>
        </div>
      </div>
    </section>
  );
}
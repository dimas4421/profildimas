import ScrollReveal from "./ScrollReveal";

// 🔧 GANTI data testimoni di bawah ini dengan data asli Anda
const testimonials = [
  {
    name: "Ahmad Fauzi",
    role: "IT Manager, PT. Contoh",
    quote:
      "Dimas memiliki kemampuan troubleshooting yang sangat baik. Mampu mengidentifikasi dan menyelesaikan masalah jaringan dengan cepat dan tepat.",
  },
  {
    name: "Siti Nurhaliza",
    role: "Project Lead, Universitas Contoh",
    quote:
      "Sebagai mahasiswa, Dimas menunjukkan profesionalisme tinggi. Kontribusinya dalam pengelolaan jaringan kampus sangat berarti bagi institusi.",
  },
  {
    name: "Budi Santoso",
    role: "CEO, Startup Teknologi",
    quote:
      "Aplikasi yang dikembangkan Dimas berkualitas tinggi. Kombinasi kemampuan pemrograman dan pemahaman jaringan menjadi nilai tambah yang luar biasa.",
  },
];

export default function Testimonials() {
  return (
    <section id="testimoni" className="py-24 lg:py-32 bg-gray-50/70">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent justify-center">
            <span className="w-6 h-[1px] bg-accent" />
            Testimoni
            <span className="w-6 h-[1px] bg-accent" />
          </span>
          <h2 className="mt-5 text-3xl sm:text-4xl font-serif font-bold tracking-tight">
            Apa Kata Mereka
          </h2>
        </ScrollReveal>

        {/* Cards */}
        <div className="mt-16 grid md:grid-cols-3 gap-8">
          {testimonials.map((t, i) => (
            <ScrollReveal key={t.name} delay={i * 100}>
              <div className="bg-white rounded-2xl p-8 border border-gray-100 h-full flex flex-col">
                {/* Quote icon */}
                <svg
                  className="w-8 h-8 text-accent/20 flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10H14.017zM0 21v-7.391c0-5.704 3.731-9.57 8.983-10.609L9.978 5.15c-2.432.917-3.995 3.638-3.995 5.849h4v10H0z" />
                </svg>

                <p className="mt-4 text-gray-500 leading-[1.8] text-[15px] flex-1">
                  &ldquo;{t.quote}&rdquo;
                </p>

                <div className="mt-8 pt-6 border-t border-gray-50 flex items-center gap-4">
                  <div className="w-11 h-11 rounded-full bg-accent/10 flex items-center justify-center text-accent font-bold text-sm flex-shrink-0">
                    {t.name
                      .split(" ")
                      .map((n) => n[0])
                      .join("")}
                  </div>
                  <div>
                    <p className="font-semibold text-gray-900 text-sm">
                      {t.name}
                    </p>
                    <p className="text-xs text-gray-400 mt-0.5">{t.role}</p>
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
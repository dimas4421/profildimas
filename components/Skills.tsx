import ScrollReveal from "./ScrollReveal";
import SkillBar from "./SkillBar";

// 🔧 GANTI level sesuai kemampuan Anda
const programmingSkills = [
  { name: "PHP", level: 90 },
  { name: "React", level: 85 },
  { name: "Python", level: 80 },
];

// 🔧 GANTI/TAHBAH skill jaringan sesuai keahlian Anda
const networkSkills = [
  "Network Infrastructure",
  "Troubleshooting",
  "Network Security",
  "Routing & Switching",
  "Firewall Management",
  "Network Monitoring",
  "TCP/IP & OSI Model",
  "VLAN & Subnetting",
];

export default function Skills() {
  return (
    <section id="keahlian" className="py-24 lg:py-32">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="text-center max-w-2xl mx-auto">
          <span className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.2em] uppercase text-accent justify-center">
            <span className="w-6 h-[1px] bg-accent" />
            Keahlian
            <span className="w-6 h-[1px] bg-accent" />
          </span>
          <h2 className="mt-5 text-3xl sm:text-4xl font-serif font-bold tracking-tight">
            Kompetensi Teknis
          </h2>
          <p className="mt-4 text-gray-400">
            Kombinasi kemampuan pemrograman dan keahlian jaringan untuk
            menghasilkan solusi IT yang komprehensif.
          </p>
        </ScrollReveal>

        {/* Cards */}
        <div className="mt-16 grid md:grid-cols-2 gap-8">
          {/* Programming Card */}
          <ScrollReveal>
            <div className="bg-gray-50/70 rounded-2xl p-8 border border-gray-100 h-full">
              <h3 className="text-lg font-semibold mb-8 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5"
                    />
                  </svg>
                </span>
                Pemrograman
              </h3>
              <div className="space-y-6">
                {programmingSkills.map((skill) => (
                  <SkillBar
                    key={skill.name}
                    name={skill.name}
                    level={skill.level}
                  />
                ))}
              </div>
            </div>
          </ScrollReveal>

          {/* Networking Card */}
          <ScrollReveal delay={150}>
            <div className="bg-gray-50/70 rounded-2xl p-8 border border-gray-100 h-full">
              <h3 className="text-lg font-semibold mb-8 flex items-center gap-3">
                <span className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0">
                  <svg
                    className="w-5 h-5 text-accent"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                    strokeWidth={1.5}
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M8.288 15.038a5.25 5.25 0 017.424 0M5.106 11.856c3.807-3.808 9.98-3.808 13.788 0M1.924 8.674c5.565-5.565 14.587-5.565 20.152 0M12.53 18.22l-.53.53-.53-.53a.75.75 0 011.06 0z"
                    />
                  </svg>
                </span>
                Jaringan
              </h3>
              <div className="flex flex-wrap gap-3">
                {networkSkills.map((skill) => (
                  <span
                    key={skill}
                    className="px-4 py-2.5 bg-white border border-gray-100 rounded-xl text-sm text-gray-600 hover:border-accent hover:text-accent transition-colors duration-200 cursor-default"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
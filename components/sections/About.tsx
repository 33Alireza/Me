import TechBadge from "@/components/ui/TechBadge";
import { profile } from "@/data/profile";
import { skills, SkillCategory } from "@/data/skills";
import Reveal from "@/components/ui/Reveal";

export default function About() {
  const categoryLabels: Record<SkillCategory, string> = {
    language: "Languages",
    mobile: "Mobile",
    library: "Libraries & Architecture",
    tool: "Tools & Platforms",
  };

  const categories: SkillCategory[] = ["language", "mobile", "library", "tool"];

  const stats = [
    { num: "1+", label: "Years of Experience" },
    { num: "5+", label: "Projects Completed" },
    { num: "10+", label: "Open Source Contributions" },
    { num: "1", label: "Passion for Coding" },
  ];

  return (
    <section
      id="about"
      className="section"
      style={{ position: "relative", zIndex: 11 }}
    >
      <div className="space-y-12">
        <div className="about-layout">
          <div>
            <Reveal>
              <div className="label">My Journey</div>
            </Reveal>
            <div className="about-stats">
              {stats.map((stat, index) => (
                <Reveal key={stat.label} delay={(index % 2) * 80}>
                  <div className="stat-card card-hover h-full">
                    <div className="stat-num">{stat.num}</div>
                    <div className="stat-label">{stat.label}</div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
          <div>
            <Reveal>
              <div>
                <div className="label">Overview</div>
                {profile.bioParagraphs.map((paragraph, index) => (
                  <p
                    key={index}
                    className="about-text"
                    dangerouslySetInnerHTML={{ __html: paragraph }}
                  />
                ))}
              </div>
            </Reveal>
          </div>
        </div>

        {/* Tech Stack Grid */}
        <Reveal>
          <div className="pt-6 border-t border-[var(--border)]">
            <div className="label mb-6">Tech Stack & Expertise</div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
              {categories.map((cat, index) => {
                const catSkills = skills.filter((s) => s.category === cat);
                if (catSkills.length === 0) return null;
                return (
                  <div
                    key={cat}
                    className="bg-[var(--card)] border border-[var(--border)] rounded-2xl p-5 backdrop-blur-[10px] card-hover h-full flex flex-col justify-between"
                  >
                    <div>
                      <h4 className="font-['Space_Mono',monospace] text-xs uppercase tracking-wider text-[var(--code-blue-light)] mb-4">
                        {categoryLabels[cat]}
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {catSkills.map((skill) => (
                          <TechBadge
                            key={skill.id}
                            name={skill.name}
                            iconKey={skill.iconKey}
                          />
                        ))}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

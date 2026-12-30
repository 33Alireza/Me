import SectionHeader from "@/components/layout/SectionHeader";
import Badge from "@/components/ui/Badge";
import { socials } from "@/data/socials";
import Reveal from "@/components/ui/Reveal";

export default function Social() {
  return (
    <section
      id="social"
      className="section"
      style={{ position: "relative", zIndex: 11 }}
    >
      <Reveal>
        <SectionHeader label="Connect" title="Social" highlight="Profiles" />
      </Reveal>
      <div className="social-platforms">
        {socials.map((item, index) => (
          <Reveal key={item.platform} delay={(index % 3) * 80}>
            <a
              className="platform-card card-hover h-full flex flex-col justify-between"
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
            >
              <div>
                <div className="platform-top">
                  <div className="platform-icon">
                    <i className={item.icon}></i>
                  </div>
                  <Badge variant="platform">{item.badge}</Badge>
                </div>
                <div className="platform-name">{item.platform}</div>
                <div className="platform-handle">{item.handle}</div>
                <div className="platform-desc">{item.description}</div>
              </div>
              <div className="platform-link">
                {item.linkText} <span className="link-arrow">→</span>
              </div>
            </a>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

import fs from "fs";
import path from "path";
import Image from "next/image";
import Button from "@/components/ui/Button";
import { profile } from "@/data/profile";
import { getAssetPath } from "@/lib/asset";
import Reveal from "@/components/ui/Reveal";

export default function Hero() {
  const hasResume = fs.existsSync(
    path.join(process.cwd(), "public/resume.pdf"),
  );
  const isProd = process.env.NODE_ENV === "production";
  const resumeHref = isProd ? "/Me/resume.pdf" : "/resume.pdf";

  return (
    <section
      id="hero"
      className="section min-h-[70vh] lg:min-h-[80vh] flex items-center pt-2 pb-6"
      style={{ position: "relative", zIndex: 11 }}
    >
      <Reveal>
        <div className="hero-grid grid grid-cols-1 lg:grid-cols-[1.2fr_0.8fr] gap-6 lg:gap-12 w-full items-center">
          {/* Photo on mobile: order-1 (above text), small. On desktop: order-2 (right side), max-w-[380px] */}
          <div className="flex justify-center items-center w-full order-1 lg:order-2">
            <div
              className="w-full max-w-[160px] sm:max-w-[200px] lg:max-w-[380px] h-auto relative rounded-3xl overflow-hidden"
              style={{ boxShadow: "0 25px 50px var(--neon-glow)" }}
            >
              <Image
                src={getAssetPath("/profile.jpg")}
                alt="Alireza Yousefzadeh"
                width={800}
                height={1000}
                priority
                className="object-contain w-full h-auto rounded-3xl"
              />
            </div>
          </div>

          {/* Text block: order-2 on mobile (below photo), order-1 on desktop (left side) */}
          <div className="order-2 lg:order-1">
            <div className="hero-status">
              <span className="status-dot"></span>
              {profile.tagline}
            </div>
            <h1 className="hero-name">
              <span>Software</span>
              <br />
              <span className="filled">Engineer</span>
              <br />
              <span>& Geek</span>
            </h1>
            <p className="hero-desc">
              I build high-quality mobile applications and I love contributing to
              open-source projects.
            </p>
            <div className="hero-ctas flex flex-wrap gap-4">
              <Button variant="primary" href="#projects">
                View My Work
              </Button>
              <Button variant="ghost" href="#contact">
                Contact Me
              </Button>
              {hasResume && (
                <Button
                  variant="ghost"
                  href={resumeHref}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Resume <i className="fa-solid fa-file-pdf text-xs"></i>
                </Button>
              )}
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}

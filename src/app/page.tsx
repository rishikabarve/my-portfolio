import Link from "next/link";
import { RetroHeader } from "@/components/RetroHeader";
import { interests, projects } from "@/lib/content";

export default function Home() {
  return (
    <main className="container">
      <RetroHeader />

      <section id="about" className="scroll-anchor page-animate">
        <h2 className="pixel-title">About</h2>
        <div className="retro-card intro-card">
          <div className="intro-content">
            <p className="intro-lead">
              Hi, I&apos;m Rishika Barve - a Computer Engineering graduate focused
              on backend development, problem-solving, and intelligent systems.
            </p>
            <p className="intro-lead">
              I&apos;ve worked on projects using Java, Spring Boot, DSA, and
              Machine Learning, building applications that combine performance,
              scalability, and practical usability. I enjoy solving complex
              problems and continuously improving my development skills.
            </p>
            <p className="intro-lead">
              Check out my <span className="projects-highlight">projects</span>{" "}
              to see what I&apos;ve been building.
            </p>
          </div>
          <div className="intro-footer">
            <div className="intro-location">
              <span aria-hidden>📍</span>
              <span>India</span>
            </div>
          </div>
        </div>
      </section>

      <section id="interests" className="scroll-anchor page-animate">
        <h2 className="pixel-title">Interests</h2>
        <div className="pixel-frame">
          <div className="interests-panel">
          {interests.map((interest) => (
            <div key={interest.label} className="interest-item">
              <span aria-hidden>{interest.icon}</span>
              <span>{interest.label}</span>
            </div>
          ))}
          </div>
        </div>
      </section>

      <section id="projects" className="scroll-anchor page-animate">
        <h2 className="pixel-title">Projects</h2>
        <div className="card-list">
          {projects.map((project) => (
            <Link key={project.slug} href={project.href} className="work-card">
              <div
                className="work-thumb"
                style={{ backgroundImage: `url(${project.image})` }}
              />
              <div className="work-body">
                <p className="work-chip">{project.tag}</p>
              <h3>{project.title}</h3>
              <p>{project.summary}</p>
              <span>Explore now →</span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <footer>© 2026 Rishika Barve</footer>
    </main>
  );
}

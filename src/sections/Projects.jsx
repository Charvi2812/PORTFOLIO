import { ArrowUpRight, Github } from "lucide-react";

const projects = [
  {
    title: "Civic Pulse",
    description:
      "CivicPulse is a next-generation civic engagement platform that empowers citizens to report, track, and verify public infrastructure issues in real time. Built for speed, transparency, and accountability, it bridges the gap between the public and urban management.",
    image: "/projects/Civicpulse.jpg",
    tags: ["React", "Tailwind CSS", "FastAPI", "Appwrite"],
    github: "https://github.com/Charvi2812/Smart-Public-Service-CRM-PS-CRM",
    link: "https://civicpulse-public.vercel.app/",
  },
  {
    title: "PayLater",
    description:
      "An AI-powered responsible BNPL and financial wellness prototype. It evaluates whether a purchase is financially safe using a transparent risk model, debt-to-income headroom, a financial stress index, explainable recommendations, and an interactive what-if simulator.",
    image: "/projects/Paylater.png",
    tags: ["React", "Tailwind CSS", "FastAPI", "Supabase", "Random Forest"],
    github: "https://github.com/Charvi2812/PayLater",
    link: "https://pay-later-self.vercel.app/",
  },
  {
    title: "Celestia",
    description:
      "A full-stack astronomy web application that lets users travel back in time and visualize the night sky as it appeared on any date, time, and location, with stars, planets, constellations, and astronomy insights.",
    image: "/projects/celestia.png",
    tags: ["React", "Tailwind CSS", "FastAPI", "Three.js", "Pydantic"],
    github: "https://github.com/Charvi2812/celestial-time-capsule",
    link: "https://celestial-time-capsule-2zk8.vercel.app/",
  },
  {
    title: "Check your well being",
    description:
      "A machine learning web application that predicts mental health risk based on social media usage patterns and personal attributes, with real-time predictions from a FastAPI backend.",
    image: "/projects/well being.png",
    tags: ["JavaScript", "CSS", "FastAPI", "Scikit-learn", "Pandas"],
    github: "https://github.com/Charvi2812/Check-how-well-you-are...",
    link: "https://check-how-well-you-are-1.onrender.com/",
  },
  {
    title: "Health-Tech",
    description:
      "A full-featured health-tech solution with inventory management, an AI chatbot, and a personalized fitness tracker.",
    image: "/projects/Healthcare-web.jpg",
    tags: ["TypeScript", "HTML", "JavaScript"],
    github: "https://github.com/Charvi2812/Health-care-website",
  },
  {
    title: "Binge Watch",
    description:
      "An AI-powered movie recommendation system that discovers similar movies by analyzing genres, keywords, cast, and other movie metadata.",
    image: "/projects/BingeWatch.png",
    tags: ["Streamlit", "FastAPI", "Python", "Pandas", "NumPy", "Scikit-learn", "NLP"],
    github: "https://github.com/Charvi2812/Binge-Watch",
  },
];

const ProjectAlbumCard = ({ project }) => (
  <article
    className="project-card group glass rounded-2xl overflow-hidden"
    onMouseMove={(event) => {
      const bounds = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
      event.currentTarget.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
    }}
  >
    <div className="project-image relative overflow-hidden">
      <img src={project.image} alt={project.title} />
      <div className="project-image-shade" />
      <div className="project-image-links">
        {project.link && <a href={project.link} aria-label={`Open ${project.title} project`} target="_blank" rel="noreferrer"><ArrowUpRight /></a>}
        <a href={project.github} aria-label={`${project.title} source code on GitHub`} target="_blank" rel="noreferrer"><Github /></a>
      </div>
    </div>
    <div className="project-album-copy">
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => <span key={tag} className="project-tag">{tag}</span>)}
      </div>
    </div>
  </article>
);

export const Projects = () => (
  <section
    id="projects"
    className="projects-section py-32 relative overflow-hidden"
    onMouseMove={(event) => {
      const bounds = event.currentTarget.getBoundingClientRect();
      event.currentTarget.style.setProperty(
        "--section-spotlight-x",
        `${event.clientX - bounds.left}px`,
      );
      event.currentTarget.style.setProperty(
        "--section-spotlight-y",
        `${event.clientY - bounds.top}px`,
      );
    }}
  >
    <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
    <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
    <div className="container mx-auto px-6 relative z-10">
      <div className="text-center mx-auto max-w-3xl mb-16">
        <h2 className="section-display-heading animate-fade-in">
          Featured Projects
        </h2>
        <p className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
          Projects that
          <span className="font-serif italic font-normal text-white">
            {" "}make an impact.
          </span>
        </p>
        <p className="text-muted-foreground animate-fade-in animation-delay-200">
          A selection of my recent work, from complex web applications to
          innovative tools that solve real-world problems.
        </p>
      </div>

      <div className="project-album" aria-label="Moving project photo album">
        <div className="project-track">
          <div className="project-track-group">
            {projects.map((project) => <ProjectAlbumCard key={project.title} project={project} />)}
          </div>
          <div className="project-track-group project-track-duplicate" aria-hidden="true" inert="">
            {projects.map((project) => <ProjectAlbumCard key={`${project.title}-duplicate`} project={project} />)}
          </div>
        </div>
      </div>
    </div>
  </section>
);

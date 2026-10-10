import { ArrowUpRight, Github } from "lucide-react";
import { AnimatedBorderButton } from "@/components/AnimatedBorderButton";
const projects = [
  {
    title: "Civic Pulse",
    description:
      "CivicPulse is a next-generation civic engagement platform that empowers citizens to report, track, and verify public infrastructure issues in real-time. Built for speed, transparency, and accountability, it bridges the gap between the public and urban management.",
    image: "/projects/Civicpulse.jpg",
    tags: ["React", "Tailwind CSS", "Fast API", "Appwrite"],
   
    github: "https://github.com/Charvi2812/Smart-Public-Service-CRM-PS-CRM",
    link: "https://civicpulse-public.vercel.app/",
  },
  {
    title: "PayLater",
    description: "The AI-Powered Responsible BNPL & Financial Wellness System is a prototype financial decision-support and wellness platform. It evaluates whether a Buy Now, Pay Later (BNPL) purchase is financially safe for a consumer by combining a transparent rule-based risk model, an evolutionary machine learning risk classifier, a Debt-to-Income (DTI) headroom engine, a 0–100 Financial Stress Index, explainable AI recommendation logic, an interactive What-If Simulator, an AI Wellness Assistant, and beginner-friendly financial education in English and Hinglish.",
    image: "/projects/Paylater.png",
    tags: ["React", "Tailwind CSS", "Fast API", "Supabase", "Random Forest"],
   
    github: "https://github.com/Charvi2812/PayLater",
    link: "https://pay-later-self.vercel.app/",
  },
   {
    title: "Celestia",
    description:
      "A full-stack astronomy web application that lets users travel back in time and visualize the night sky exactly as it appeared on any date, time, and location. Whether it's your birthday, an anniversary, or a historic event, Celestial Time Capsule recreates the celestial view with stars, planets, constellations, and astronomy insights.",
    image: "/projects/celestia.png",
    tags: ["React", "Tailwind CSS", "Fast API", "Three.js", "Pydantic"],
   
    github: "https://github.com/Charvi2812/celestial-time-capsule",
    link: "https://celestial-time-capsule-2zk8.vercel.app/",
  },
   {
    title: "Check your well being",
    description:
      "A Machine Learning-based web application that predicts an individual's mental health risk based on social media usage patterns and personal attributes. The application combines a FastAPI backend with an interactive frontend to provide real-time predictions.",
    image: "/projects/well being.png",
    tags: ["JavaScript", "CSS", "Fast API", "Scikit-learn", "Pandas"],
   
    github: "https://github.com/Charvi2812/Check-how-well-you-are...",
    link: "https://check-how-well-you-are-1.onrender.com/",
  },
  {
    title: "Health-Tech",
    description:
      "A full-featured Health-Tech solution with inventory management, AI Charbot and personalized fitness tracker.",
    image: "/projects/Healthcare-web.jpg",
    tags: ["TypeScript", "HTML", "JavaScript"],
   
    github: "https://github.com/Charvi2812/Health-care-website",
  },
  {
    title: "Binge Watch",
    description:
      "Binge Watch is an AI-powered movie recommendation system that helps users discover movies based on their interests. The system uses machine learning techniques to recommend similar movies by analyzing movie metadata such as genres, keywords, cast, and other features.",
    image: "/projects/BingeWatch.png",
    tags: ["Streamlit", "FastAPI", "Python", "Pandas","Numpy", "Scikit-learn", "NLP"],
    
    github: "https://github.com/Charvi2812/Binge-Watch",
  },

];

export const Projects = () => {
  return (
    <section
      id="projects"
      className="projects-section py-32 relative overflow-hidden"
      onMouseMove={(event) => {
        const section = event.currentTarget;
        const bounds = section.getBoundingClientRect();
        section.style.setProperty("--section-spotlight-x", `${event.clientX - bounds.left}px`);
        section.style.setProperty("--section-spotlight-y", `${event.clientY - bounds.top}px`);
      }}
    >
      {/* Bg glows */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 left-0 w-64 h-64 bg-highlight/5 rounded-full blur-3xl" />
      <div className="container mx-auto px-6 relative z-10">
        {/* Section Header */}
        <div className="text-center mx-auto max-w-3xl mb-16">
          <h2 className="section-display-heading animate-fade-in">
            Featured Projects
          </h2>
          <p className="text-4xl md:text-5xl font-bold mt-4 mb-6 animate-fade-in animation-delay-100 text-secondary-foreground">
            Projects that
            <span className="font-serif italic font-normal text-white">
              {" "}
              make an impact.
            </span>
          </p>
          <p className="text-muted-foreground animate-fade-in animation-delay-200">
            A selection of my recent work, from complex web applications to
            innovative tools that solve real-world problems.
          </p>
        </div>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {projects.map((project, idx) => (
            <div
              key={idx}
              className="project-card group glass rounded-2xl overflow-hidden animate-fade-in md:row-span-1"
              style={{ animationDelay: `${(idx + 1) * 100}ms` }}
              onMouseMove={(event) => {
                const card = event.currentTarget;
                const bounds = card.getBoundingClientRect();
                card.style.setProperty("--spotlight-x", `${event.clientX - bounds.left}px`);
                card.style.setProperty("--spotlight-y", `${event.clientY - bounds.top}px`);
              }}
            >
              {/* Image */}
              <div className="project-image relative overflow-hidden aspect-video">
                <img
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div
                  className="absolute inset-0 
                bg-gradient-to-t from-card via-card/50
                 to-transparent opacity-60"
                />
                {/* Overlay Links */}
                <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <a
                    href={project.link}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <ArrowUpRight className="w-5 h-5" />
                  </a>
                  <a
                    href={project.github}
                    className="p-3 rounded-full glass hover:bg-primary hover:text-primary-foreground transition-all"
                  >
                    <Github className="w-5 h-5" />
                  </a>
                </div>
              </div>

              {/* Content */}
              <div className="p-6 space-y-4">
                <div className="flex items-start justify-between">
                  <h3 className="text-xl font-semibold group-hover:text-primary transition-colors">
                    {project.title}
                  </h3>
                  <ArrowUpRight
                    className="w-5 h-5 
                  text-muted-foreground group-hover:text-primary
                   group-hover:translate-x-1 
                   group-hover:-translate-y-1 transition-all"
                  />
                </div>
                <p className="project-hover-copy text-muted-foreground text-sm">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag, tagIdx) => (
                    <span
                      key={tagIdx}
                      className="project-tag px-4 py-1.5 rounded-full bg-surface text-xs font-medium border border-border/50 text-muted-foreground hover:border-primary/50 hover:text-primary transition-all duration-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* View All CTA */}
        <div className="text-center mt-12 animate-fade-in animation-delay-500">
          <AnimatedBorderButton>
            View All Projects
            <ArrowUpRight className="w-5 h-5" />
          </AnimatedBorderButton>
        </div>
      </div>
    </section>
  );
};

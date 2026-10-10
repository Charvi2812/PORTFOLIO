const highlights = [
  {
    title: "Clean Code",
    description:
      "Writing maintainable, scalable code that stands the test of time.",
  },
  {
    title: "Performance",
    description:
      "Optimizing for speed and delivering for better user experience.",
  },
  {
    title: "Collaboration",
    description: "Working closely with teams to bring ideas to life.",
  },
  {
    title: "Innovation",
    description:
      "Staying ahead with the latest technologies and best practices.",
  },
];

const TypingParagraph = ({ text, delay = 0 }) => (
  <p className="typing-paragraph" style={{ "--typing-start": `${delay}ms` }}>
    {text.split(" ").map((word, index) => (
      <span key={`${word}-${index}`} style={{ "--word-delay": `${delay + index * 85}ms` }}>
        {word}
      </span>
    ))}
  </p>
);

export const About = () => {
  return (
    <section id="about" className="py-32 relative overflow-hidden">
      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Column */}
          <div className="space-y-8">
            <div className="animate-fade-in">
              <h2 className="section-display-heading">
                About Me
              </h2>
            </div>

            <p className="text-4xl md:text-5xl font-bold leading-tight animate-fade-in animation-delay-100 text-secondary-foreground">
              Building real world,
              <span className="font-serif italic font-normal text-white"> one component at a time.</span>
            </p>

            <div className="space-y-4 text-muted-foreground">
              <TypingParagraph
                text="I'm a passionate software engineer crafting digital products that make a difference. My journey started with a curiosity for how things work on the web, and it has evolved into a deep expertise in modern frontend technologies."
                delay={350}
              />
              <TypingParagraph
                text="I specialize in Artificial Intelligence and Machine Learning, building everything from sleek landing pages to complex enterprise applications. My approach combines technical excellence with a keen eye for design and user experience."
                delay={3350}
              />
            </div>

           
          </div>

          {/* Right Column - Hilights */}
          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, idx) => (
              <article
                key={idx}
                className="about-card glass p-6 rounded-2xl animate-fade-in"
                style={{ "--card-delay": `${idx * 240}ms` }}
              >
                <h3 className="text-lg font-semibold mb-2">{item.title}</h3>
                <p className="text-sm text-muted-foreground">
                  {item.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

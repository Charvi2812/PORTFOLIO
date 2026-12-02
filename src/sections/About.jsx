import { ArrowDown, BrainCircuit, Code2, Database, Gauge, Lightbulb, Rocket, Users } from "lucide-react";
import { useEffect, useRef } from "react";

const highlights = [
  { icon: Code2, title: "Frontend Engineering", description: "Building responsive, polished interfaces with React, JavaScript, and Tailwind CSS.", detail: "React · Next.js · Tailwind" },
  { icon: BrainCircuit, title: "AI & Machine Learning", description: "Turning machine learning and language models into useful, explainable product features.", detail: "NLP · Scikit-learn · LangChain" },
  { icon: Database, title: "Full Stack Building", description: "Connecting thoughtful user experiences to APIs, data, and reliable backend services.", detail: "FastAPI · Node.js · Supabase" },
  { icon: Lightbulb, title: "Product Thinking", description: "Starting with real user needs and shaping complex problems into clear experiences.", detail: "Research · Prototyping · UX" },
  { icon: Gauge, title: "Performance & Quality", description: "Keeping applications fast, maintainable, and easy to use across devices.", detail: "Accessibility · Optimization" },
  { icon: Rocket, title: "From Idea to Launch", description: "Taking projects through implementation, iteration, and deployment.", detail: "Git · Vercel · Render" },
  { icon: Users, title: "Collaborative Work", description: "Sharing ideas, learning quickly, and working with teams to make better products.", detail: "Communication · Teamwork" },
];

export const About = () => {
  const sectionRef = useRef(null);
  const trackRef = useRef(null);
  const reelViewportRef = useRef(null);
  const reelTrackRef = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const track = trackRef.current;
    if (!section || !track) return undefined;

    let frame = 0;
    const updateStory = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const bounds = section.getBoundingClientRect();
        const scrollLength = section.offsetHeight - window.innerHeight;
        const progress = Math.max(0, Math.min(1, -bounds.top / scrollLength));
        const panelWidth = track.children[0]?.getBoundingClientRect().width ?? window.innerWidth;
        const storyStep = progress * (highlights.length + 1);
        const cardProgress = Math.max(0, Math.min(highlights.length - 1, storyStep - 1));
        const panelOffset = storyStep < 1
          ? storyStep * panelWidth
          : storyStep <= highlights.length
            ? panelWidth
            : panelWidth + (storyStep - highlights.length) * panelWidth;
        track.style.transform = `translate3d(-${panelOffset}px, 0, 0)`;

        const reel = reelTrackRef.current;
        const cards = reel?.querySelectorAll(".about-card") ?? [];
        const firstCard = cards[0];
        const reelGap = reel ? parseFloat(getComputedStyle(reel).columnGap) || 0 : 0;
        const cardStep = (firstCard?.offsetWidth ?? 0) + reelGap;
        if (reel) reel.style.transform = `translate3d(-${cardProgress * cardStep}px, 0, 0)`;
        const currentCard = Math.min(highlights.length - 1, Math.round(cardProgress));
        cards.forEach((card, index) => {
          if (index <= currentCard) card.classList.add("card-seen");
          card.classList.toggle("is-current", index === currentCard);
        });
        section.classList.toggle("is-visible", bounds.top < window.innerHeight);
      });
    };

    updateStory();
    window.addEventListener("scroll", updateStory, { passive: true });
    window.addEventListener("resize", updateStory);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", updateStory);
      window.removeEventListener("resize", updateStory);
    };
  }, []);

  return (
    <section id="about" ref={sectionRef} className="about-story">
      <div className="about-story-viewport">
        <div className="about-ambience" aria-hidden="true">
          <span className="about-orb about-orb-one" />
          <span className="about-orb about-orb-two" />
          <span className="about-orbit-ring orbit-ring-one" />
          <span className="about-orbit-ring orbit-ring-two" />
          <span className="about-code-mark code-mark-one">&lt;/&gt;</span>
          <span className="about-code-mark code-mark-two">AI</span>
          <span className="about-code-mark code-mark-three">01</span>
          <div className="code-window">
            <span className="code-window-title"><i /> portfolio.model.js</span>
            <pre><code>{`const model = train(data);\nmodel.fit(features, labels);\nconst result = model.predict(input);\nreturn optimize(result);\nconst model = train(data);\nmodel.fit(features, labels);\nconst result = model.predict(input);\nreturn optimize(result);`}</code></pre>
            <span className="code-window-caret" />
          </div>
          <div className="code-window code-window-two">
            <span className="code-window-title"><i /> risk_model.py</span>
            <pre><code>{`for sample in dataset:\n    score = model.predict(sample)\n    explain(score, features)\nreturn safe_recommendation\nfor sample in dataset:\n    score = model.predict(sample)\n    explain(score, features)\nreturn safe_recommendation`}</code></pre>
          </div>
          <div className="code-window code-window-three">
            <span className="code-window-title"><i /> app.service.ts</span>
            <pre><code>{`async function buildProduct() {\n  const data = await fetchData();\n  return createExperience(data);\n}\nasync function buildProduct() {\n  const data = await fetchData();\n  return createExperience(data);\n}`}</code></pre>
          </div>
          <div className="code-window code-window-four">
            <span className="code-window-title"><i /> optimize.pipeline</span>
            <pre><code>{`features = normalize(data)\nmodel = train(features)\nmetrics = evaluate(model)\nship_when_ready(metrics)\nfeatures = normalize(data)\nmodel = train(features)\nmetrics = evaluate(model)\nship_when_ready(metrics)`}</code></pre>
          </div>
          <svg className="ml-graph" viewBox="0 0 520 280" fill="none" role="presentation">
            <path className="graph-axis" d="M35 20V245H500" />
            <path className="graph-line graph-line-a" d="M42 210C105 205 105 150 166 159S239 214 294 142 374 155 408 85 470 88 494 37" />
            <path className="graph-line graph-line-b" d="M42 225C95 203 123 198 166 183S240 171 294 112 363 126 408 119 461 61 494 72" />
            <circle className="graph-node node-one" cx="166" cy="159" r="5" />
            <circle className="graph-node node-two" cx="294" cy="142" r="5" />
            <circle className="graph-node node-three" cx="408" cy="85" r="5" />
          </svg>
          <svg className="ml-graph graph-secondary" viewBox="0 0 520 280" fill="none" role="presentation">
            <path className="graph-axis" d="M35 20V245H500" />
            <path className="graph-line graph-line-a" d="M42 190C93 188 116 174 155 185S221 128 274 151 345 116 388 130 449 72 494 46" />
            <path className="graph-line graph-line-b" d="M42 222C100 200 121 218 168 165S235 196 283 119 347 153 400 94 456 105 494 60" />
          </svg>
          <svg className="ml-graph graph-tertiary" viewBox="0 0 520 280" fill="none" role="presentation">
            <path className="graph-axis" d="M35 20V245H500" />
            <path className="graph-line graph-line-a" d="M42 222C96 220 121 184 164 191S226 136 280 147 350 92 392 111 456 66 494 32" />
            <path className="graph-line graph-line-b" d="M42 203C102 196 128 160 170 171S239 181 292 123 357 139 410 84 464 101 494 56" />
          </svg>
          <svg className="ml-graph graph-quaternary" viewBox="0 0 520 280" fill="none" role="presentation">
            <path className="graph-axis" d="M35 20V245H500" />
            <path className="graph-line graph-line-a" d="M42 220C96 215 126 182 168 193S229 165 282 151 347 103 392 116 454 83 494 42" />
            <path className="graph-line graph-line-b" d="M42 198C104 205 123 176 171 168S233 195 286 132 352 142 401 94 455 111 494 63" />
          </svg>
          <div className="network-lines"><span /><span /><span /><span /><span /></div>
        </div>

        <div className="about-story-track" ref={trackRef}>
          <article className="about-story-panel about-intro-panel">
            <div className="about-panel-inner text-center">
              <p className="about-eyebrow">SOFTWARE ENGINEER · AI/ML SPECIALIST</p>
              <h2 className="section-display-heading">About Me</h2>
              <p className="about-lead">Building real world,<span className="font-serif italic font-normal text-white"> one component at a time.</span></p>
              <div className="about-paragraphs">
                <p>I'm a passionate software engineer crafting digital products that make a difference. My journey started with a curiosity for how things work on the web, and it has evolved into a deep expertise in modern frontend technologies.</p>
                <p>I specialize in Artificial Intelligence and Machine Learning, building everything from sleek landing pages to complex enterprise applications. My approach combines technical excellence with a keen eye for design and user experience.</p>
              </div>
              <div className="scroll-direction-hint"><span>Scroll to explore</span><span className="scroll-hint-line" /></div>
            </div>
          </article>

          <article className="about-story-panel about-highlight-panel">
            <div className="about-panel-inner highlight-panel-inner">
              <p className="about-eyebrow">WHAT I BRING <span>· SCROLL TO EXPLORE</span></p>
              <div className="about-card-reel-viewport" ref={reelViewportRef}>
                <div className="about-card-reel" ref={reelTrackRef}>
                  {highlights.map((item, index) => (
                    <article className="about-card glass" key={item.title}>
                      <div className="about-card-icon"><item.icon aria-hidden="true" /></div>
                      <span className="about-card-count">CAPABILITY 0{index + 1}</span>
                      <h2>{item.title}</h2>
                      <p>{item.description}</p>
                      <span className="about-card-detail">{item.detail}</span>
                    </article>
                  ))}
                </div>
              </div>
              <span className="panel-scroll-hint">Keep scrolling <span>→</span></span>
            </div>
          </article>

          <article className="about-story-panel about-finish-panel">
            <div className="about-panel-inner text-center">
              <p className="about-eyebrow">THAT'S HOW I BUILD</p>
              <h2 className="section-display-heading">Ideas into impact.</h2>
              <p className="about-lead">Take a look at what I've made.</p>
              <a className="about-project-arrow" href="#projects" aria-label="Continue down to projects"><ArrowDown aria-hidden="true" /></a>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
};

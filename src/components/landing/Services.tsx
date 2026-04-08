import { Zap, PenTool, Camera, Scissors } from "lucide-react";

const services = [
  {
    icon: Zap,
    title: "Strategic Ideation",
    desc: "Every concept sparks from client pain points, engineered for maximum conversion impact.",
    features: ["Pain-point mapping", "Conversion engineering", "Audience research"],
  },
  {
    icon: PenTool,
    title: "Script Optimization",
    desc: "Every word sharpens the hook, propelling viewers straight to your call-to-action.",
    features: ["Hook-first scripting", "CTA optimization", "Persuasion frameworks"],
  },
  {
    icon: Camera,
    title: "Shooting",
    desc: "Every angle captures raw emotion, locking eyes until they hit 'book now'.",
    features: ["Cinematic framing", "Emotional storytelling", "Brand consistency"],
  },
  {
    icon: Scissors,
    title: "Retention Editing",
    desc: "Every cut builds unstoppable momentum, turning watchers into paying clients.",
    features: ["Strategic pacing", "Attention triggers", "Conversion-driven cuts"],
  },
];

const Services = () => {
  return (
    <section id="services" className="py-24 md:py-36 relative overflow-hidden">
      <div className="ghost-number -bottom-16 left-[5%]">03</div>
      <div className="container mx-auto px-6 max-w-5xl relative z-10">
        <div className="section-fade mb-16 md:pl-[5%]">
          <div className="label-rotated text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4">
            Services
          </div>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-black leading-[1.05] mb-4">
            What We{" "}
            <span className="gold-gradient-text">Deliver</span>
          </h2>
          <p className="text-muted-foreground text-base font-light max-w-md">
            Four pillars designed to grow your brand and your revenue.
          </p>
        </div>
        <div className="grid md:grid-cols-2 gap-6 stagger-children">
          {services.map((s, i) => (
            <div
              key={i}
              className={`scale-reveal card-luxury flex flex-col ${i === 1 ? "md:-mt-6" : ""}`}
            >
              <div className="flex items-center justify-between mb-6">
                <div className="w-10 h-10 border border-primary/30 flex items-center justify-center" style={{ borderRadius: "2px" }}>
                  <s.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="font-heading text-4xl font-black text-primary/5">0{i + 1}</span>
              </div>
              <h3 className="font-heading text-lg font-bold mb-3">{s.title}</h3>
              <p className="text-muted-foreground mb-6 leading-relaxed text-sm font-light flex-1">{s.desc}</p>
              <ul className="space-y-2 border-t border-border/30 pt-4">
                {s.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-xs text-secondary-foreground tracking-wide">
                    <span className="w-1 h-1 bg-primary" />
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;

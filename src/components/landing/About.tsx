const About = () => {
  return (
    <section id="about" className="py-24 md:py-36 relative overflow-hidden">
      <div className="ghost-number top-0 right-[5%]">07</div>
      <div className="container mx-auto px-6 max-w-3xl relative z-10">
        <div className="slide-left md:pl-[5%]">
          <div className="label-rotated text-xs font-bold tracking-[0.2em] uppercase text-primary mb-4">
            About
          </div>
          <h2 className="font-heading text-3xl md:text-5xl lg:text-6xl font-black mb-10 leading-[1.05]">
            Meet{" "}
            <span className="gold-gradient-text hand-underline">Sajed Barouni</span>
          </h2>
          <div className="space-y-6 text-secondary-foreground leading-[1.8] text-sm md:text-base font-light">
            <p className="blur-reveal">
              I didn't start as a "video editor." I started as someone obsessed with understanding
              why some content prints money while the rest gets ignored.
            </p>
            <p className="blur-reveal delay-200">
              After studying sales psychology, platform algorithms, and retention science,
              I built a system that turns raw footage into revenue-generating content machines
              for coaches, agencies, and personal brands.
            </p>
            <p className="blur-reveal delay-400">
              Today, I lead a team of editors and strategists who eat, sleep, and breathe
              conversion-driven content. We don't just make your videos look good —{" "}
              <span className="text-primary font-semibold">we make them work.</span>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

import { motion } from "framer-motion";
import content from "./data/content.json";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0 },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1 },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.08 } },
};

const navLinks = [
  { label: "Overview", href: "#overview" },
  { label: "Offerings", href: "#offerings" },
  { label: "System", href: "#system" },
  { label: "Proof", href: "#proof" },
  { label: "About", href: "#about" },
  { label: "FAQ", href: "#faq" },
];

// Partner logos from pCloud folder
const partnerLogos = [
  { name: "SmartScout", file: "smartscout.png" },
  { name: "Pacvue", file: "pacvue.png" },
  { name: "BidX", file: "bidx.png" },
  { name: "Sellozo", file: "sellozo.png" },
  { name: "m19", file: "m19.png" },
  { name: "Velocity Sellers", file: "velocity-sellers.png" },
  { name: "Xena", file: "xena.png" },
  { name: "Ecomist", file: "ecomist.png" },
  { name: "Trellis", file: "trellis.png" },
  { name: "OnlineMarketing.de", file: "onlinemarketing.de.png" },
];

const mediaLogos = [
  { name: "NBC", file: "nbc.png" },
  { name: "AP News", file: "ap news.png" },
  { name: "Digital Journal", file: "digital journal.png" },
  { name: "Barchart", file: "barchart.png" },
  { name: "International Business Times", file: "international business times.png" },
  { name: "US Business News", file: "usbusinessnews.png" },
  { name: "American Press", file: "american press.png" },
  { name: "BizWeekly", file: "bizweekly.png" },
  { name: "Daily Tech Geek", file: "daily tech geek.png" },
  { name: "The Financial Metrics", file: "the financial metrics.png" },
];

const LogoMarquee = ({ logos, direction = "left", speed = 30 }) => {
  const duplicatedLogos = [...logos, ...logos];
  return (
    <div className="relative overflow-hidden py-4">
      <motion.div
        className="flex gap-12 items-center"
        animate={{
          x: direction === "left" ? ["0%", "-50%"] : ["-50%", "0%"],
        }}
        transition={{
          x: {
            duration: speed,
            repeat: Infinity,
            ease: "linear",
          },
        }}
      >
        {duplicatedLogos.map((logo, index) => (
          <div
            key={`${logo.name}-${index}`}
            className="flex-shrink-0 px-4"
          >
            <img
              src={`/assets/partners/${logo.file}`}
              alt={logo.name}
              className="h-10 w-auto max-w-[140px] object-contain opacity-70 grayscale hover:opacity-100 hover:grayscale-0 transition-all duration-300"
            />
          </div>
        ))}
      </motion.div>
    </div>
  );
};

const Button = ({ href, children, variant = "primary" }) => {
  const base =
    "inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-semibold tracking-wide transition";
  const styles =
    variant === "primary"
      ? "bg-white text-[#0a0b10] shadow-neon hover:scale-[1.02] hover:bg-white/90"
      : "border border-white/20 bg-white/5 text-white hover:border-white/50 hover:bg-white/10";
  return (
    <a href={href} className={`${base} ${styles}`}>
      {children}
    </a>
  );
};

const SectionHeader = ({ eyebrow, title, subtitle }) => (
  <div className="text-center">
    <p className="text-xs uppercase tracking-[0.35em] text-neon/80">{eyebrow}</p>
    <h2 className="mt-3 font-display text-3xl font-semibold text-white md:text-4xl">
      {title}
    </h2>
    {subtitle ? (
      <p className="mt-3 text-base text-mist">{subtitle}</p>
    ) : null}
  </div>
);

export default function App() {
  const { pages, products, social, footer } = content;

  return (
    <div className="min-h-screen bg-ink text-white">
      <div className="relative overflow-hidden">
        <div className="pointer-events-none absolute inset-0 bg-radial-glow opacity-70" />
        <header className="fixed top-0 left-0 right-0 z-50 bg-ink/80 backdrop-blur-lg border-b border-white/5">
          <nav className="mx-auto flex w-full max-w-6xl items-center justify-between px-6 py-4">
            <div className="flex items-center gap-3">
              <img
                src="/assets/logos/david-zimmermann-logo.png"
                alt="David Zimmermann"
                className="h-10 w-10 rounded-full border border-white/10 bg-white/10"
              />
              <div>
                <p className="text-sm font-semibold tracking-wide">
                  {content.site.name}
                </p>
                <p className="text-xs text-mist">Performance Growth Studio</p>
              </div>
            </div>
            <div className="hidden items-center gap-6 text-sm text-mist lg:flex">
              {navLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition hover:text-white"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div className="hidden items-center gap-3 md:flex">
              <Button href={pages.homepage.hero.cta.url} variant="ghost">
                Free Training
              </Button>
              <Button href={products[0].url}>Unlock A.A.S.S.</Button>
            </div>
          </nav>
        </header>

        <section
          id="overview"
          className="relative z-10 mx-auto grid w-full max-w-6xl items-center gap-12 px-6 pb-24 pt-28 lg:grid-cols-[1.1fr_0.9fr]"
        >
          <motion.div
            variants={stagger}
            initial="hidden"
            animate="visible"
            className="space-y-8"
          >
            <motion.p
              variants={fadeUp}
              className="text-xs uppercase tracking-[0.35em] text-neon/80"
            >
              {pages.homepage.hero.greeting}
            </motion.p>
            <motion.h1
              variants={fadeUp}
              className="text-balance font-display text-4xl font-semibold leading-tight md:text-5xl"
            >
              {pages.homepage.hero.headline}{" "}
              <span className="text-neon">{pages.homepage.hero.subheadline}</span>
            </motion.h1>
            <motion.p variants={fadeUp} className="max-w-xl text-lg text-mist">
              {pages.homepage.hero.description}
            </motion.p>
            <motion.p
              variants={fadeUp}
              className="max-w-xl text-sm italic text-white/70"
            >
              {pages.homepage.hero.quote}
            </motion.p>
            <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
              <Button href={pages.homepage.hero.cta.url}>
                {pages.homepage.hero.cta.text}
              </Button>
              <Button href={products[0].url} variant="ghost">
                Explore the System
              </Button>
            </motion.div>
          </motion.div>
          <motion.div
            variants={fadeIn}
            initial="hidden"
            animate="visible"
            className="relative"
          >
            <div className="absolute -left-10 top-10 h-60 w-60 animate-floaty rounded-full bg-glow/20 blur-3xl" />
            <div className="glass-card relative rounded-3xl p-6 shadow-neon">
              <img
                src={`/${pages.homepage.hero.image}`}
                alt="David Zimmermann"
                className="h-[420px] w-full object-cover"
              />
              <div className="mt-6 grid gap-3 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-mist">
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.25em] text-white/70">
                  <span>Performance Snapshot</span>
                  <span className="text-neon">1100+ Clients</span>
                </div>
                <p className="text-base text-white">
                  {pages.homepage.featuredBy.title} global brands & agencies
                  scaling with your systems.
                </p>
              </div>
            </div>
          </motion.div>
        </section>
      </div>

      <section className="section-glow bg-carbon py-16 overflow-hidden">
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center gap-6 px-6">
          <SectionHeader
            eyebrow="Global Proof"
            title={pages.homepage.featuredBy.title}
            subtitle="Recognized across the Amazon ecosystem, software platforms, and high-growth communities."
          />
          <div className="w-full mt-4">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50 text-center mb-2">Trusted by Industry Leaders</p>
            <LogoMarquee logos={partnerLogos} direction="left" speed={25} />
          </div>
          <div className="w-full">
            <p className="text-xs uppercase tracking-[0.3em] text-white/50 text-center mb-2">As Seen In</p>
            <LogoMarquee logos={mediaLogos} direction="right" speed={30} />
          </div>
        </div>
      </section>

      <section id="offerings" className="bg-ink py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <SectionHeader
            eyebrow="Offerings"
            title="High-leverage engagements for growth"
            subtitle="Choose the depth that matches your ambition, from the complete system to bespoke consulting."
          />
          <motion.div
            variants={stagger}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.2 }}
            className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3"
          >
            {products.map((product, index) => (
              <motion.div
                key={product.id}
                variants={fadeUp}
                className={`glass-card flex h-full flex-col rounded-3xl p-6 ${
                  index === 0 ? "border-neon/40 shadow-neon" : ""
                }`}
              >
                <img
                  src={`/${product.image}`}
                  alt={product.name}
                  className="h-40 w-full rounded-2xl object-cover"
                />
                <div className="mt-5 flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
                  <span>{product.type}</span>
                  <span className="text-neon">{product.price ?? "On request"}</span>
                </div>
                <h3 className="mt-4 text-xl font-semibold">{product.name}</h3>
                <p className="mt-3 text-sm text-mist">
                  {product.shortDescription}
                </p>
                <div className="mt-auto pt-6">
                  <Button href={product.url} variant="ghost">
                    Learn More
                  </Button>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section id="system" className="bg-carbon py-20">
        <div className="mx-auto grid w-full max-w-6xl gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="space-y-6"
          >
            <SectionHeader
              eyebrow="System"
              title={pages.coursePage.intro.title}
              subtitle={pages.coursePage.intro.subtitle}
            />
            <motion.p variants={fadeUp} className="text-mist">
              {pages.coursePage.intro.note}
            </motion.p>
            <motion.div variants={fadeUp} className="glass-card rounded-2xl p-6">
              <h3 className="text-xl font-semibold">
                {pages.coursePage.courseDescription.title}
              </h3>
              <ul className="mt-4 space-y-3 text-sm text-mist">
                {pages.coursePage.courseDescription.points.map((point) => (
                  <li key={point} className="flex gap-2">
                    <span className="mt-1 h-2 w-2 rounded-full bg-neon" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-xs uppercase tracking-[0.3em] text-white/60">
                {pages.coursePage.courseDescription.note}
              </p>
            </motion.div>
          </motion.div>
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            variants={stagger}
            className="grid gap-6"
          >
            {pages.coursePage.features.map((feature) => (
              <motion.div
                key={feature.title}
                variants={fadeUp}
                className="glass-card rounded-3xl p-6"
              >
                {feature.image ? (
                  <img
                    src={`/${feature.image}`}
                    alt={feature.title}
                    className="h-44 w-full rounded-2xl object-cover"
                  />
                ) : null}
                <h4 className="mt-5 text-lg font-semibold">{feature.title}</h4>
                <p className="mt-3 text-sm text-mist">{feature.description}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="relative bg-ink py-24">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_top,_rgba(70,240,255,0.12),_transparent_45%)]" />
        <div className="relative mx-auto w-full max-w-6xl px-6">
          <SectionHeader
            eyebrow="Curriculum"
            title={pages.coursePage.whatYouLearn.title}
            subtitle={pages.coursePage.whatYouLearn.value}
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.3 }}
              variants={stagger}
              className="space-y-6"
            >
              <motion.div
                variants={fadeUp}
                className="glass-card rounded-3xl p-6 shadow-neon"
              >
                <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
                  <span>Education Core</span>
                  <span className="text-neon">{pages.coursePage.whatYouLearn.value}</span>
                </div>
                <h3 className="mt-4 text-2xl font-semibold text-white">
                  Strategy that compounds every KPI.
                </h3>
                <p className="mt-3 text-sm text-mist">
                  {pages.coursePage.intro.subtitle}
                </p>
                <div className="mt-6 overflow-hidden rounded-2xl border border-white/10 bg-white/5">
                  <img
                    src="/assets/images/profit-formula-screenshot.png"
                    alt="Profit formula preview"
                    className="h-56 w-full object-cover"
                  />
                </div>
              </motion.div>
              <motion.div
                variants={fadeUp}
                className="grid gap-4 rounded-3xl border border-white/10 bg-white/5 p-6"
              >
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-white">Outcome driven</p>
                  <span className="rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs uppercase tracking-[0.2em] text-white/70">
                    A.A.S.S.
                  </span>
                </div>
                <p className="text-sm text-mist">
                  Every module is built around decision frameworks, repeatable SOPs,
                  and execution templates designed to move profit fast.
                </p>
                <div className="grid gap-3 text-xs text-white/70 sm:grid-cols-2">
                  <div className="rounded-2xl border border-white/10 bg-ink/60 px-4 py-3">
                    Tactical ad structures
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-ink/60 px-4 py-3">
                    Budget control systems
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-ink/60 px-4 py-3">
                    Target research playbooks
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-ink/60 px-4 py-3">
                    KPI impact tracking
                  </div>
                </div>
              </motion.div>
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={stagger}
              className="grid gap-4"
            >
              {pages.coursePage.whatYouLearn.topics.map((topic, index) => (
                <motion.div
                  key={topic}
                  variants={fadeUp}
                  className="group flex items-start gap-4 rounded-2xl border border-white/10 bg-white/5 p-4 text-sm text-mist transition hover:border-neon/40 hover:bg-white/10"
                >
                  <div className="flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-2xl border border-white/10 bg-ink/60 text-xs font-semibold text-white/80 transition group-hover:border-neon/60 group-hover:text-white">
                    {String(index + 1).padStart(2, "0")}
                  </div>
                  <div>
                    <p className="text-white">{topic}</p>
                    <p className="mt-2 text-xs text-white/50">
                      Applied in real campaign builds, not theory slides.
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href={products[0].url}>Unlock A.A.S.S.</Button>
            <Button href={pages.homepage.hero.cta.url} variant="ghost">
              Get the Free Training
            </Button>
          </div>
        </div>
      </section>

      <section className="bg-carbon py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <SectionHeader
            eyebrow="Value Stack"
            title={pages.coursePage.bonuses.title}
            subtitle="Assets, templates, and systems that compound performance."
          />
          <div className="mt-12 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {pages.coursePage.bonuses.items.map((bonus) => (
              <div
                key={bonus.item}
                className="glass-card rounded-2xl p-5"
              >
                <p className="text-sm text-mist">{bonus.item}</p>
                <p className="mt-4 text-xs uppercase tracking-[0.3em] text-neon">
                  Value {bonus.value}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="proof" className="bg-ink py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <SectionHeader
            eyebrow="Proof"
            title={pages.coursePage.socialProof.title}
            subtitle={pages.coursePage.socialProof.subtitle}
          />
          <div className="mt-12 grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="glass-card rounded-3xl p-6">
              <div className="flex items-center justify-between text-xs uppercase tracking-[0.3em] text-white/60">
                <span>Student Review</span>
                <span className="text-neon">{pages.coursePage.guarantee.title}</span>
              </div>
              <p className="mt-4 text-sm text-mist">
                {pages.coursePage.guarantee.subtitle}
              </p>
              <p className="mt-2 text-xs text-white/50">
                {pages.coursePage.guarantee.note}
              </p>
              <div className="mt-6 space-y-4 text-sm text-mist">
                {pages.coursePage.testimonialStory.story.slice(0, 6).map((line) => (
                  <p key={line}>{line}</p>
                ))}
                <p className="text-white">
                  — {pages.coursePage.testimonialStory.name},{" "}
                  {pages.coursePage.testimonialStory.title}
                </p>
              </div>
            </div>
            <div className="grid gap-6">
              <img
                src={`/${pages.homepage.testimonials.image}`}
                alt="Course reviews"
                className="rounded-3xl border border-white/10"
              />
              <img
                src="/assets/testimonials/testimonials-wall.png"
                alt="Testimonials wall"
                className="rounded-3xl border border-white/10"
              />
            </div>
          </div>
          <div className="mt-10 flex flex-wrap justify-center gap-4">
            <Button href={products[0].url}>Start the System</Button>
            <Button href={pages.homepage.hero.cta.url} variant="ghost">
              Get the Free Chapter
            </Button>
          </div>
        </div>
      </section>

      <section className="relative bg-carbon py-20">
        <div className="absolute inset-0">
          <img
            src="/assets/backgrounds/hero-background.png"
            alt="Automation background"
            className="h-full w-full object-cover opacity-20"
          />
        </div>
        <div className="relative mx-auto w-full max-w-6xl px-6">
          <SectionHeader
            eyebrow="Perspective"
            title={pages.coursePage.automationSection.title}
            subtitle="We turn fear into leverage with systems that protect profitability."
          />
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {pages.coursePage.automationSection.points.map((point) => (
              <div
                key={point}
                className="glass-card rounded-2xl px-5 py-4 text-sm text-mist"
              >
                {point}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="about" className="bg-ink py-20">
        <div className="mx-auto grid w-full max-w-6xl items-center gap-12 px-6 lg:grid-cols-[0.9fr_1.1fr]">
          <div className="glass-card rounded-3xl p-6">
            <img
              src="/assets/images/david-photo.jpg"
              alt="David Zimmermann"
              className="h-[420px] w-full rounded-2xl object-cover"
            />
          </div>
          <div className="space-y-6">
            <SectionHeader
              eyebrow="Founder Story"
              title={pages.aboutPage.title}
              subtitle={pages.aboutPage.intro}
            />
            <div className="space-y-4 text-sm text-mist">
              {pages.aboutPage.bio.map((line) => (
                <p key={line}>{line}</p>
              ))}
            </div>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="glass-card rounded-2xl p-5">
                <h4 className="text-base font-semibold">
                  {pages.aboutPage.vision.title}
                </h4>
                <p className="mt-3 text-sm text-mist">
                  {pages.aboutPage.vision.vision}
                </p>
              </div>
              <div className="glass-card rounded-2xl p-5">
                <h4 className="text-base font-semibold">Mission</h4>
                <p className="mt-3 text-sm text-mist">
                  {pages.aboutPage.vision.mission}
                </p>
              </div>
            </div>
            <div className="glass-card rounded-2xl p-5 text-sm text-mist">
              <p className="text-white">{pages.aboutPage.connect.title}</p>
              <p className="mt-3">{pages.aboutPage.connect.description}</p>
              <p className="mt-3 text-neon">{pages.aboutPage.connect.contact}</p>
            </div>
          </div>
        </div>
      </section>

      <section id="faq" className="bg-carbon py-20">
        <div className="mx-auto w-full max-w-5xl px-6">
          <SectionHeader
            eyebrow="FAQ"
            title="Answers for fast-moving teams"
            subtitle="Straightforward clarity for decision makers."
          />
          <div className="mt-10 space-y-4">
            {pages.coursePage.faq.map((item) => (
              <details
                key={item.question}
                className="glass-card rounded-2xl p-5 text-sm text-mist"
              >
                <summary className="cursor-pointer list-none text-base font-semibold text-white">
                  {item.question}
                </summary>
                <p className="mt-3 text-sm text-mist">{item.answer}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="bg-ink py-20">
        <div className="mx-auto w-full max-w-6xl px-6">
          <div className="shimmer-border rounded-[32px] p-[1px] shadow-glow">
            <div className="rounded-[31px] bg-ink px-8 py-12 text-center">
              <h2 className="font-display text-3xl font-semibold">
                {pages.coursePage.closing.title}
              </h2>
              <p className="mt-4 text-mist">
                {pages.coursePage.closing.points.join(" ")}
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <Button href={products[0].url}>Unlock the System</Button>
                <Button href={pages.homepage.hero.cta.url} variant="ghost">
                  Start Free Course
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 bg-carbon py-10">
        <div className="mx-auto flex w-full max-w-6xl flex-col gap-6 px-6 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="font-semibold">{content.site.owner}</p>
            <p className="text-xs text-mist">{footer.copyright}</p>
          </div>
          <div className="flex flex-wrap gap-4 text-xs text-mist">
            {Object.entries(social).map(([key, url]) => (
              <a key={key} href={url} className="hover:text-white">
                {key}
              </a>
            ))}
          </div>
        </div>
      </footer>
    </div>
  );
}

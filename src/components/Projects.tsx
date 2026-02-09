import { FaTelegram, FaGithub, FaGlobe, FaDownload, FaMobileAlt } from "react-icons/fa";
import botLogo from "../assets/NbkristBotLogo.png";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Projects = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const headingRef = useRef<HTMLDivElement>(null);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Heading animation
      gsap.from(headingRef.current, {
        scrollTrigger: {
          trigger: headingRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        ease: "power2.out",
      });

      // Cards animations with stagger
      cardsRef.current.forEach((card, index) => {
        if (card) {
          gsap.from(card, {
            scrollTrigger: {
              trigger: card,
              start: "top 80%",
              toggleActions: "play none none reverse",
            },
            y: 100,
            opacity: 0,
            duration: 0.6,
            delay: index * 0.15,
            ease: "power2.out",
          });
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const projects = [
    {
      name: "QIK",
      tagline: "Campus Companion App",
      description:
        "Native Android app for NBKRIST students. Live attendance tracking, mid-marks visualization, and peer leaderboard rankings. Version 1.0.1 released on GitHub.",
      logo: "🎯", // Placeholder - replace with actual QIK logo if available
      metrics: "v1.0.1 live • Serving NBKRIST student body",
      features: [
        "Live attendance visualization with color-coded warnings",
        "M1/M2 marks tracking with semester averages",
        "Peer leaderboard (filter by year, branch, section)",
        "Secure Google Sign-In powered by Clerk",
        "Dark glassmorphism UI optimized for mobile",
      ],
      techStack: ["React Native", "Expo", "Clerk Auth", "LibSQL", "TypeScript"],
      links: [
        { type: "website", url: "https://qik.tobioffice.dev", icon: <FaGlobe />, label: "Website" },
        { type: "github", url: "https://github.com/tobioffice/QIK", icon: <FaGithub />, label: "Source" },
        { 
          type: "download", 
          url: "https://github.com/tobioffice/QIK/releases/download/nbkristqik/qik.v1.0.1.apk", 
          icon: <FaDownload />, 
          label: "Download APK" 
        },
      ],
      badge: "🚀 Flagship",
      badgeColor: "bg-amber-600",
    },
    {
      name: "NbkristQik",
      tagline: "Telegram Bot • Proven at Scale",
      description:
        "Telegram bot for instant academic info access. Used by 2500+ NBKRIST students daily. Optimized with Redis caching architecture that reduced database query load by 85-90%.",
      logo: botLogo,
      metrics: "2500+ active users • 85-90% query reduction",
      features: [
        "Quick attendance check from anywhere",
        "Mid-term marks viewing with instant updates",
        "24/7 availability with <1s response time",
        "Redis-powered caching for scalability",
        "Replaced manual portal checking for entire college",
      ],
      techStack: ["TypeScript", "Cheerio", "LibSQL (Turso)", "Redis", "Telegram Bot API"],
      links: [
        { type: "telegram", url: "https://t.me/nbkristqik", icon: <FaTelegram />, label: "Try Bot" },
        { type: "github", url: "https://github.com/tobioffice/NbkristQik", icon: <FaGithub />, label: "Source" },
      ],
      badge: "⚡ Production",
      badgeColor: "bg-blue-600",
    },
  ];

  return (
    <div
      ref={sectionRef}
      id="projects"
      className="min-h-screen bg-gradient-to-r from-amber-50 to-amber-100 py-16 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-7xl mx-auto">
        <div ref={headingRef} className="text-center mb-12">
          <h2 className="text-4xl font-bold text-amber-800 mb-3 font-[Underdog]">
            Projects
          </h2>
          <p className="text-amber-700 text-lg">
            Real products serving real users in production
          </p>
        </div>

        <div className="space-y-8">
          {projects.map((project, index) => (
            <div
              key={project.name}
              ref={(el) => (cardsRef.current[index] = el)}
              className="bg-white rounded-2xl shadow-xl overflow-hidden transform hover:scale-[1.01] transition-all duration-300 hover:shadow-2xl"
            >
              <div className="p-8 md:p-10">
                {/* Header */}
                <div className="flex flex-col md:flex-row md:items-start gap-6 mb-6">
                  <div className="flex-shrink-0">
                    {typeof project.logo === "string" && project.logo.startsWith("http") ? (
                      <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl overflow-hidden bg-amber-100 flex items-center justify-center">
                        <img
                          src={project.logo}
                          alt={`${project.name} Logo`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    ) : typeof project.logo === "string" ? (
                      <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl bg-gradient-to-br from-amber-400 to-amber-600 flex items-center justify-center text-5xl shadow-lg">
                        {project.logo}
                      </div>
                    ) : (
                      <div className="w-24 h-24 md:w-28 md:h-28 rounded-2xl overflow-hidden bg-amber-100 flex items-center justify-center">
                        <img
                          src={project.logo}
                          alt={`${project.name} Logo`}
                          className="w-full h-full object-cover"
                        />
                      </div>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-3 mb-2">
                      <h3 className="text-3xl font-bold text-amber-800">
                        {project.name}
                      </h3>
                      <span
                        className={`${project.badgeColor} text-white px-3 py-1 rounded-full text-xs font-bold shadow-md`}
                      >
                        {project.badge}
                      </span>
                    </div>
                    <p className="text-amber-600 font-semibold mb-3 text-lg">
                      {project.tagline}
                    </p>
                    <p className="text-gray-700 mb-4 leading-relaxed">
                      {project.description}
                    </p>
                    <div className="flex flex-wrap items-center gap-3 mb-4">
                      <div className="bg-amber-50 px-4 py-2 rounded-lg border-l-4 border-amber-600">
                        <p className="text-sm font-semibold text-amber-800">
                          {project.metrics}
                        </p>
                      </div>
                    </div>

                    {/* Links */}
                    <div className="flex flex-wrap gap-3">
                      {project.links.map((link, linkIndex) => (
                        <a
                          key={linkIndex}
                          href={link.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all duration-300 shadow-md hover:shadow-lg ${
                            link.type === "telegram"
                              ? "bg-blue-500 text-white hover:bg-blue-600"
                              : link.type === "github"
                                ? "bg-gray-800 text-white hover:bg-gray-900"
                                : link.type === "download"
                                  ? "bg-green-600 text-white hover:bg-green-700"
                                  : "bg-amber-600 text-white hover:bg-amber-700"
                          }`}
                        >
                          {link.icon}
                          <span>{link.label}</span>
                        </a>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Features */}
                <div className="mb-6">
                  <h4 className="text-sm font-bold text-amber-800 mb-3 uppercase tracking-wide">
                    Key Features
                  </h4>
                  <ul className="grid grid-cols-1 md:grid-cols-2 gap-2">
                    {project.features.map((feature, featureIndex) => (
                      <li
                        key={featureIndex}
                        className="flex items-start gap-2 text-gray-700"
                      >
                        <span className="text-amber-600 font-bold mt-0.5">•</span>
                        <span className="text-sm leading-relaxed">{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Tech Stack */}
                <div>
                  <h4 className="text-sm font-bold text-amber-800 mb-3 uppercase tracking-wide">
                    Technologies
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {project.techStack.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-3 py-1.5 bg-gradient-to-r from-amber-100 to-amber-50 text-amber-800 rounded-lg text-sm font-medium border border-amber-200 shadow-sm hover:shadow-md transition-shadow duration-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Projects;

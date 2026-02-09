import { useEffect, useRef } from "react";
import {
  SiTypescript,
  SiJavascript,
  SiRust,
  SiPython,
  SiReact,
  SiExpo,
  SiTailwindcss,
  SiNodedotjs,
  SiExpress,
  SiPostgresql,
  SiRedis,
  SiGit,
  SiLinux,
  SiVite,
  SiDocker,
} from "react-icons/si";
import { FaDatabase } from "react-icons/fa";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Skills = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const skillsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(skillsRef.current?.children || [], {
        scrollTrigger: {
          trigger: skillsRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 30,
        opacity: 0,
        duration: 0.5,
        stagger: 0.05,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const skillCategories = [
    {
      title: "Languages",
      skills: [
        { name: "TypeScript", icon: <SiTypescript />, level: "Expert" },
        { name: "JavaScript", icon: <SiJavascript />, level: "Expert" },
        { name: "Rust", icon: <SiRust />, level: "Learning" },
        { name: "Python", icon: <SiPython />, level: "Intermediate" },
      ],
    },
    {
      title: "Frontend",
      skills: [
        { name: "React", icon: <SiReact />, level: "Expert" },
        { name: "React Native", icon: <SiReact />, level: "Proficient" },
        { name: "Expo", icon: <SiExpo />, level: "Proficient" },
        { name: "TailwindCSS", icon: <SiTailwindcss />, level: "Expert" },
      ],
    },
    {
      title: "Backend",
      skills: [
        { name: "Node.js", icon: <SiNodedotjs />, level: "Expert" },
        { name: "Express", icon: <SiExpress />, level: "Expert" },
        { name: "PostgreSQL", icon: <SiPostgresql />, level: "Proficient" },
        { name: "LibSQL", icon: <FaDatabase />, level: "Proficient" },
        { name: "Redis", icon: <SiRedis />, level: "Proficient" },
      ],
    },
    {
      title: "Tools & DevOps",
      skills: [
        { name: "Git", icon: <SiGit />, level: "Expert" },
        { name: "Linux", icon: <SiLinux />, level: "Expert" },
        { name: "Vite", icon: <SiVite />, level: "Proficient" },
        { name: "Docker", icon: <SiDocker />, level: "Learning" },
      ],
    },
  ];

  return (
    <div
      ref={sectionRef}
      className="py-16 bg-gradient-to-r from-amber-100 to-amber-50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-amber-800 mb-4 font-[Underdog]">
            Skills & Technologies
          </h2>
          <p className="text-amber-700 text-lg">
            Building with modern tools, learning what's next
          </p>
        </div>

        <div ref={skillsRef} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skillCategories.map((category, catIndex) => (
            <div key={catIndex} className="space-y-4">
              <h3 className="text-xl font-bold text-amber-800 mb-4 font-[Underdog]">
                {category.title}
              </h3>
              <div className="space-y-3">
                {category.skills.map((skill, skillIndex) => (
                  <div
                    key={skillIndex}
                    className="bg-white rounded-lg p-4 shadow-md hover:shadow-lg transition-shadow duration-300 group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="text-2xl text-amber-600 group-hover:scale-110 transition-transform duration-300">
                        {skill.icon}
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-gray-800">
                          {skill.name}
                        </div>
                        <div className="text-xs text-amber-600">
                          {skill.level}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-block bg-white rounded-lg shadow-lg p-6 max-w-2xl">
            <h4 className="text-lg font-bold text-amber-800 mb-2">
              Currently Learning
            </h4>
            <p className="text-gray-700">
              <span className="font-semibold text-amber-700">Rust</span> for systems programming, 
              <span className="font-semibold text-amber-700"> C++/Qt</span> for KDE contributions, 
              preparing for <span className="font-semibold text-amber-700">GSoC 2026</span>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Skills;

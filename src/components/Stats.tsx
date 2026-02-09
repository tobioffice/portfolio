import { useEffect, useRef } from "react";
import { FaUsers, FaBolt, FaMobile, FaGraduationCap, FaLinux } from "react-icons/fa";
import gsap from "gsap";
import ScrollTrigger from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const Stats = () => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(statsRef.current?.children || [], {
        scrollTrigger: {
          trigger: statsRef.current,
          start: "top 80%",
          toggleActions: "play none none reverse",
        },
        y: 50,
        opacity: 0,
        duration: 0.6,
        stagger: 0.1,
        ease: "power2.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const stats = [
    {
      icon: <FaUsers className="text-3xl" />,
      value: "2500+",
      label: "Active Users",
      description: "NbkristQik serves the entire NBKRIST student body daily",
    },
    {
      icon: <FaBolt className="text-3xl" />,
      value: "85-90%",
      label: "Performance Boost",
      description: "Redis caching slashed database query load",
    },
    {
      icon: <FaMobile className="text-3xl" />,
      value: "Native Apps",
      label: "Production Experience",
      description: "From Telegram bots to React Native apps in production",
    },
    {
      icon: <FaGraduationCap className="text-3xl" />,
      value: "GSoC 2026",
      label: "Open Source",
      description: "Preparing for KDE contributions (Qt/C++)",
    },
    {
      icon: <FaLinux className="text-3xl" />,
      value: "CachyOS",
      label: "Linux Power User",
      description: "Daily driver with custom development environment",
    },
  ];

  return (
    <div
      ref={sectionRef}
      className="py-16 bg-gradient-to-r from-amber-50 to-amber-100"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold text-amber-800 mb-4 font-[Underdog]">
            Impact & Growth
          </h2>
          <p className="text-amber-700 text-lg">
            Real metrics from projects in production
          </p>
        </div>

        <div
          ref={statsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6"
        >
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-lg p-6 transform hover:scale-105 transition-all duration-300 hover:shadow-xl"
            >
              <div className="flex flex-col items-center text-center">
                <div className="w-16 h-16 bg-gradient-to-br from-amber-500 to-amber-600 rounded-full flex items-center justify-center text-white mb-4 shadow-lg">
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-amber-800 mb-1">
                  {stat.value}
                </div>
                <div className="text-sm font-semibold text-amber-700 mb-2">
                  {stat.label}
                </div>
                <p className="text-xs text-gray-600 leading-relaxed">
                  {stat.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Stats;

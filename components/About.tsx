'use client';

import { useEffect, useRef, useState } from 'react';
import { Code2, Users, Lightbulb, Target } from 'lucide-react';

export default function About() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.3 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  const values = [
    {
      icon: Code2,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable code that stands the test of time'
    },
    {
      icon: Users,
      title: 'Collaboration',
      description: 'Working closely with teams to deliver exceptional user experiences'
    },
    {
      icon: Lightbulb,
      title: 'Innovation',
      description: 'Staying current with emerging technologies and best practices'
    },
    {
      icon: Target,
      title: 'Results',
      description: 'Focusing on solutions that drive business value and user satisfaction'
    }
  ];

  return (
    <section ref={sectionRef} id="about" className="py-20 px-4 sm:px-6 lg:px-8 relative">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              About <span className="text-blue-400">Me</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-400 to-emerald-400 mx-auto mb-8"></div>
          </div>

          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className={`space-y-6 transition-all duration-1000 delay-200 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-10'}`}>
              <div className="relative">
                <div className="absolute -inset-4 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-lg blur-lg"></div>
                <div className="relative bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-lg p-8">
                  <p className="text-lg text-slate-300 leading-relaxed mb-6">
                    With over <span className="text-blue-400 font-semibold">5+ years</span> of experience in full-stack development, 
                    I specialize in creating robust, scalable applications using modern technologies like 
                    <span className="text-emerald-400 font-medium"> React, Node.js, and cloud platforms</span>.
                  </p>
                  
                  <p className="text-lg text-slate-300 leading-relaxed mb-6">
                    I'm passionate about writing clean, efficient code and building user-centric solutions 
                    that solve real-world problems. My approach combines technical expertise with 
                    strategic thinking to deliver products that exceed expectations.
                  </p>
                  
                  <div className="flex items-center gap-4 pt-4">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400">50+</div>
                      <div className="text-sm text-slate-400">Projects</div>
                    </div>
                    <div className="w-px h-12 bg-slate-600"></div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-emerald-400">5+</div>
                      <div className="text-sm text-slate-400">Years Experience</div>
                    </div>
                    <div className="w-px h-12 bg-slate-600"></div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-orange-400">15+</div>
                      <div className="text-sm text-slate-400">Technologies</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            <div className={`grid grid-cols-1 sm:grid-cols-2 gap-6 transition-all duration-1000 delay-400 ${isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'}`}>
              {values.map((value, index) => (
                <div
                  key={value.title}
                  className="group bg-slate-800/40 backdrop-blur-sm border border-slate-700/50 rounded-lg p-6 hover:bg-slate-800/60 transition-all duration-300 transform hover:scale-105 hover:shadow-lg hover:shadow-blue-500/10"
                  style={{ transitionDelay: `${index * 100}ms` }}
                >
                  <div className="flex items-center justify-center w-12 h-12 bg-gradient-to-r from-blue-500/20 to-emerald-500/20 rounded-lg mb-4 group-hover:scale-110 transition-transform">
                    <value.icon className="w-6 h-6 text-blue-400" />
                  </div>
                  <h3 className="text-xl font-semibold text-white mb-3">{value.title}</h3>
                  <p className="text-slate-400 leading-relaxed">{value.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
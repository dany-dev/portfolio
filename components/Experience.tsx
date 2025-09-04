'use client';

import { useEffect, useRef, useState } from 'react';
import { Calendar, MapPin, ExternalLink } from 'lucide-react';

export default function Experience() {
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

  const experiences = [
    {
      title: 'Senior Full Stack Developer',
      company: 'TechCorp Solutions',
      period: '2022 - Present',
      location: 'Remote',
      description: 'Leading development of enterprise-scale applications using React, Node.js, and AWS. Mentoring junior developers and architecting scalable solutions.',
      technologies: ['React', 'Node.js', 'PostgreSQL', 'AWS', 'TypeScript'],
      achievements: [
        'Improved application performance by 40%',
        'Led team of 5 developers',
        'Implemented CI/CD pipelines'
      ]
    },
    {
      title: 'Full Stack Developer',
      company: 'Innovation Labs',
      period: '2020 - 2022',
      location: 'New York, NY',
      description: 'Developed responsive web applications and RESTful APIs. Collaborated with cross-functional teams to deliver high-quality software solutions.',
      technologies: ['Vue.js', 'Express', 'MongoDB', 'Docker', 'Python'],
      achievements: [
        'Built 15+ successful projects',
        'Reduced deployment time by 60%',
        'Implemented automated testing'
      ]
    },
    {
      title: 'Frontend Developer',
      company: 'Digital Agency',
      period: '2019 - 2020',
      location: 'San Francisco, CA',
      description: 'Created engaging user interfaces and optimized web performance. Worked closely with designers to implement pixel-perfect designs.',
      technologies: ['JavaScript', 'SASS', 'Webpack', 'React', 'Redux'],
      achievements: [
        'Increased user engagement by 35%',
        'Optimized load times by 50%',
        'Implemented responsive designs'
      ]
    }
  ];

  return (
    <section ref={sectionRef} id="experience" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <div className={`transition-all duration-1000 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
          <div className="text-center mb-16">
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-6">
              Professional <span className="text-orange-400">Experience</span>
            </h2>
            <div className="w-24 h-1 bg-gradient-to-r from-orange-400 to-blue-400 mx-auto mb-8"></div>
          </div>

          <div className="relative">
            {/* Timeline Line */}
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-400 via-emerald-400 to-orange-400 hidden md:block"></div>

            <div className="space-y-12">
              {experiences.map((exp, index) => (
                <div
                  key={exp.company}
                  className={`relative transition-all duration-1000 ${
                    isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 translate-x-10'
                  }`}
                  style={{ transitionDelay: `${index * 300}ms` }}
                >
                  {/* Timeline Dot */}
                  <div className="absolute left-6 w-4 h-4 bg-gradient-to-r from-blue-400 to-emerald-400 rounded-full border-4 border-slate-900 hidden md:block"></div>

                  <div className="md:ml-20">
                    <div className="bg-slate-800/60 backdrop-blur-sm border border-slate-700/50 rounded-xl p-8 hover:bg-slate-800/80 transition-all duration-300 transform hover:scale-[1.02] hover:shadow-xl">
                      <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-6">
                        <div>
                          <h3 className="text-2xl font-bold text-white mb-2">{exp.title}</h3>
                          <p className="text-xl text-blue-400 font-semibold mb-4">{exp.company}</p>
                        </div>
                        
                        <div className="flex flex-col lg:items-end gap-2">
                          <div className="flex items-center gap-2 text-slate-400">
                            <Calendar size={16} />
                            <span>{exp.period}</span>
                          </div>
                          <div className="flex items-center gap-2 text-slate-400">
                            <MapPin size={16} />
                            <span>{exp.location}</span>
                          </div>
                        </div>
                      </div>

                      <p className="text-slate-300 leading-relaxed mb-6">{exp.description}</p>

                      <div className="grid md:grid-cols-2 gap-6">
                        <div>
                          <h4 className="text-lg font-semibold text-white mb-3">Technologies</h4>
                          <div className="flex flex-wrap gap-2">
                            {exp.technologies.map((tech) => (
                              <span
                                key={tech}
                                className="px-3 py-1 bg-slate-700/50 text-slate-300 rounded-lg text-sm hover:bg-slate-700 transition-colors"
                              >
                                {tech}
                              </span>
                            ))}
                          </div>
                        </div>

                        <div>
                          <h4 className="text-lg font-semibold text-white mb-3">Key Achievements</h4>
                          <ul className="space-y-2">
                            {exp.achievements.map((achievement, i) => (
                              <li key={i} className="flex items-start gap-2 text-slate-300">
                                <span className="w-1.5 h-1.5 bg-emerald-400 rounded-full mt-2 flex-shrink-0"></span>
                                {achievement}
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
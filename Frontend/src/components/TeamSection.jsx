import { teamMembers } from '../mock';

import React, { useEffect, useRef } from 'react';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const TeamSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardsRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: titleRef.current,
            start: 'top 80%',
          },
        }
      );

      gsap.fromTo(
        cardsRef.current.children,
        { y: 80, opacity: 0, rotateY: -15 },
        {
          y: 0,
          opacity: 1,
          rotateY: 0,
          duration: 1,
          stagger: 0.2,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section id="team" ref={sectionRef} className="bg-white py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-slate-800 md:text-5xl">
            Meet Our <span className="text-teal-600">Expert Team</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Highly skilled professionals dedicated to your dental health
          </p>
        </div>

        {/* Team Grid */}
        <div ref={cardsRef} className="grid gap-8 md:grid-cols-2 lg:grid-cols-4">
          {teamMembers.map((member) => (
            <div
              key={member.id}
              className="group overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-3 hover:shadow-2xl"
            >
              <div className="relative h-80 overflow-hidden">
                <img
                  src={member.image}
                  alt={member.name}
                  className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                  loading="lazy"
                  decoding="async"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/90 via-slate-900/40 to-transparent"></div>

                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-teal-600/90 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"></div>

                {/* Content */}
                <div className="absolute right-0 bottom-0 left-0 p-6 text-white">
                  <h3 className="mb-1 translate-y-2 text-xl font-bold transition-transform duration-300 group-hover:translate-y-0">
                    {member.name}
                  </h3>
                  <p className="mb-2 text-sm font-medium text-white/90">{member.role}</p>
                  <p className="mb-3 text-xs text-white/80">{member.specialty}</p>
                  <p className="text-sm text-white/90 opacity-0 transition-opacity delay-100 duration-500 group-hover:opacity-100">
                    {member.bio}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Bottom text */}
        <div className="mt-12 text-center">
          <p className="mx-auto max-w-2xl text-slate-600">
            Our dental professionals stay current with the latest techniques and technologies
            through continuous education and training.
          </p>
        </div>
      </div>
    </section>
  );
};

export default TeamSection;

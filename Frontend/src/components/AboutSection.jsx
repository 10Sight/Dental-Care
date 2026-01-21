import { stats } from '../mock';

import React, { useEffect, useRef } from 'react';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Award, CheckCircle, Heart, Users } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const AboutSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const imageRef = useRef(null);
  const statsRef = useRef(null);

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
            end: 'top 50%',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        contentRef.current,
        { x: -50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        imageRef.current,
        { x: 50, opacity: 0 },
        {
          x: 0,
          opacity: 1,
          duration: 1,
          scrollTrigger: {
            trigger: imageRef.current,
            start: 'top 80%',
            end: 'top 50%',
            scrub: 1,
          },
        }
      );

      gsap.fromTo(
        statsRef.current.children,
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.15,
          scrollTrigger: {
            trigger: statsRef.current,
            start: 'top 85%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getIconComponent = (iconName) => {
    const icons = {
      Users,
      Award,
      UserCheck: Users,
      TrendingUp: Award,
    };
    return icons[iconName] || Heart;
  };

  const features = [
    'State-of-the-art dental technology',
    'Experienced and caring dental team',
    'Comprehensive dental services',
    'Comfortable and relaxing environment',
    'Flexible appointment scheduling',
    'Insurance and payment plans accepted',
  ];

  return (
    <section id="about" ref={sectionRef} className="bg-white py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-slate-800 md:text-5xl">
            About Our <span className="text-teal-600">Dental Clinic</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Committed to providing exceptional dental care with a personal touch
          </p>
        </div>

        <div className="mb-20 grid items-center gap-12 lg:grid-cols-2">
          {/* Content */}
          <div ref={contentRef} className="space-y-6">
            <h3 className="text-3xl leading-tight font-bold text-slate-800">
              Your Trusted Partner in Dental Health for Over 15 Years
            </h3>
            <p className="text-lg leading-relaxed text-slate-600">
              At DentalCare, we believe everyone deserves a healthy, beautiful smile. Our practice
              combines cutting-edge dental technology with compassionate, personalized care to
              deliver outstanding results.
            </p>
            <p className="text-lg leading-relaxed text-slate-600">
              From routine cleanings to complex procedures, our experienced team is dedicated to
              making your dental experience comfortable and stress-free. We take the time to
              understand your needs and create customized treatment plans that work for you.
            </p>

            <div className="space-y-3 pt-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-3">
                  <CheckCircle className="h-5 w-5 flex-shrink-0 text-teal-600" />
                  <span className="text-slate-700">{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Image */}
          <div ref={imageRef} className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-xl">
              <img
                src="https://images.unsplash.com/photo-1643916800611-1302e8d27c38?auto=format&fit=crop&w=800&q=80"
                alt="Modern dental clinic interior"
                className="h-[500px] w-full object-cover"
                loading="lazy"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/20 to-transparent"></div>
            </div>

            {/* Decorative element */}
            <div className="absolute -right-6 -bottom-6 -z-10 h-48 w-48 rounded-2xl bg-gradient-to-br from-teal-400 to-cyan-500"></div>
          </div>
        </div>

        {/* Stats */}
        <div ref={statsRef} className="grid grid-cols-2 gap-8 md:grid-cols-4">
          {stats.map((stat, index) => {
            const IconComponent = getIconComponent(stat.icon);
            return (
              <div
                key={index}
                className="rounded-xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mb-4 inline-flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-teal-500 to-cyan-600">
                  <IconComponent className="h-7 w-7 text-white" />
                </div>
                <p className="mb-2 text-3xl font-bold text-slate-800 md:text-4xl">{stat.value}</p>
                <p className="font-medium text-slate-600">{stat.label}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default AboutSection;

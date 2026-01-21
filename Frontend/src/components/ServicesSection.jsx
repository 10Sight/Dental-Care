import { services } from '../mock';

import React, { useEffect, useRef } from 'react';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Activity, AlertCircle, Heart, Hexagon, Smile, Sparkles } from 'lucide-react';

import { Button } from './ui/button';

gsap.registerPlugin(ScrollTrigger);

const ServicesSection = () => {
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
        { y: 60, opacity: 0, scale: 0.9 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          duration: 0.8,
          stagger: 0.15,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const getIconComponent = (iconName) => {
    const icons = {
      Activity,
      Sparkles,
      Smile,
      Hexagon,
      Heart,
      AlertCircle,
    };
    return icons[iconName] || Activity;
  };

  const scrollToAppointment = () => {
    const element = document.getElementById('appointment');
    if (element) {
      if (window.lenis) {
        window.lenis.scrollTo(element, { offset: 0, duration: 1.2 });
      } else {
        element.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    }
  };

  return (
    <section
      id="services"
      ref={sectionRef}
      className="bg-gradient-to-b from-slate-50 to-white py-20 md:py-32"
    >
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-slate-800 md:text-5xl">
            Our <span className="text-teal-600">Dental Services</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Comprehensive dental care tailored to your unique needs
          </p>
        </div>

        {/* Services Grid */}
        <div ref={cardsRef} className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {services.map((service) => {
            const IconComponent = getIconComponent(service.icon);
            return (
              <div
                key={service.id}
                className="group cursor-pointer overflow-hidden rounded-2xl bg-white shadow-lg transition-all duration-500 hover:-translate-y-2 hover:shadow-2xl"
              >
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 to-transparent"></div>
                  <div className="absolute bottom-4 left-4">
                    <div className="rounded-lg bg-white/90 p-2 backdrop-blur-sm">
                      <IconComponent className="h-6 w-6 text-teal-600" />
                    </div>
                  </div>
                </div>

                <div className="space-y-4 p-6">
                  <h3 className="text-xl font-bold text-slate-800 transition-colors group-hover:text-teal-600">
                    {service.title}
                  </h3>
                  <p className="leading-relaxed text-slate-600">{service.description}</p>
                  <Button
                    onClick={scrollToAppointment}
                    variant="ghost"
                    className="group h-auto p-0 font-semibold text-teal-600 hover:bg-teal-50 hover:text-teal-700"
                  >
                    Book Now
                    <svg
                      className="ml-1 h-4 w-4 transition-transform group-hover:translate-x-1"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 5l7 7-7 7"
                      />
                    </svg>
                  </Button>
                </div>
              </div>
            );
          })}
        </div>

        {/* CTA */}
        <div className="mt-16 text-center">
          <p className="mb-6 text-slate-600">
            Don't see what you're looking for? We offer many more specialized services.
          </p>
          <Button
            onClick={() =>
              document.getElementById('contact').scrollIntoView({ behavior: 'smooth' })
            }
            size="lg"
            className="bg-gradient-to-r from-teal-500 to-cyan-600 text-white hover:from-teal-600 hover:to-cyan-700"
          >
            Contact Us for More Info
          </Button>
        </div>
      </div>
    </section>
  );
};

export default ServicesSection;

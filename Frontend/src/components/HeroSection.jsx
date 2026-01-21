import React, { useEffect, useRef } from 'react';

import { gsap } from 'gsap';
import { ArrowRight, Calendar, Shield, Star } from 'lucide-react';

import { Button } from './ui/button';

const HeroSection = () => {
  const heroRef = useRef(null);
  const titleRef = useRef(null);
  const subtitleRef = useRef(null);
  const ctaRef = useRef(null);
  const imageRef = useRef(null);
  const featuresRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });

      tl.fromTo(
        titleRef.current,
        { y: 50, opacity: 0 },
        { y: 0, opacity: 1, duration: 1, delay: 0.5 }
      )
        .fromTo(
          subtitleRef.current,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8 },
          '-=0.5'
        )
        .fromTo(ctaRef.current, { y: 20, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 }, '-=0.4')
        .fromTo(
          imageRef.current,
          { x: 100, opacity: 0, scale: 0.8 },
          { x: 0, opacity: 1, scale: 1, duration: 1.2 },
          '-=1'
        )
        .fromTo(
          featuresRef.current.children,
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 },
          '-=0.6'
        );
    }, heroRef);

    return () => ctx.revert();
  }, []);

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

  const features = [
    { icon: Calendar, text: 'Easy Online Booking' },
    { icon: Shield, text: 'Safe & Sterile Environment' },
    { icon: Star, text: '5000+ Happy Patients' },
  ];

  return (
    <section
      id="hero"
      ref={heroRef}
      className="relative flex min-h-screen items-center overflow-hidden bg-gradient-to-br from-slate-50 via-white to-teal-50 pt-20"
    >
      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-0 h-96 w-96 rounded-full bg-teal-100 opacity-30 blur-3xl"></div>
        <div className="absolute bottom-20 left-0 h-96 w-96 rounded-full bg-cyan-100 opacity-30 blur-3xl"></div>
      </div>

      <div className="relative z-10 container mx-auto px-4">
        <div className="grid items-center gap-12 lg:grid-cols-2">
          {/* Left Content */}
          <div className="space-y-8">
            <div ref={titleRef}>
              <h1 className="text-5xl leading-tight font-bold text-slate-800 md:text-6xl lg:text-7xl">
                Your Perfect Smile
                <span className="block bg-gradient-to-r from-teal-600 to-cyan-600 bg-clip-text text-transparent">
                  Starts Here
                </span>
              </h1>
            </div>

            <p
              ref={subtitleRef}
              className="max-w-xl text-lg leading-relaxed text-slate-600 md:text-xl"
            >
              Experience exceptional dental care with our team of expert dentists. We combine
              advanced technology with compassionate care to give you the smile you deserve.
            </p>

            <div ref={ctaRef} className="flex flex-col gap-4 sm:flex-row">
              <Button
                onClick={scrollToAppointment}
                size="lg"
                className="group bg-gradient-to-r from-teal-500 to-cyan-600 px-8 py-6 text-lg text-white hover:from-teal-600 hover:to-cyan-700"
              >
                Book Your Appointment
                <ArrowRight className="ml-2 h-5 w-5 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button
                onClick={() => {
                  const el = document.getElementById('services');
                  if (window.lenis) window.lenis.scrollTo(el);
                  else el?.scrollIntoView({ behavior: 'smooth' });
                }}
                size="lg"
                variant="outline"
                className="border-2 border-teal-600 px-8 py-6 text-lg text-teal-600 hover:bg-teal-50"
              >
                Our Services
              </Button>
            </div>

            {/* Features */}
            <div ref={featuresRef} className="flex flex-wrap gap-6 pt-4">
              {features.map((feature, index) => (
                <div key={index} className="flex items-center space-x-2 text-slate-700">
                  <div className="rounded-full bg-teal-100 p-2">
                    <feature.icon className="h-5 w-5 text-teal-600" />
                  </div>
                  <span className="font-medium">{feature.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Content - Image */}
          <div ref={imageRef} className="relative">
            <div className="relative overflow-hidden rounded-2xl shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1629909613654-28e377c37b09?auto=format&fit=crop&w=800&q=80"
                alt="Modern Dental Clinic"
                className="h-[600px] w-full object-cover"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/30 to-transparent"></div>
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 -left-6 max-w-xs rounded-xl bg-white p-6 shadow-xl">
              <div className="flex items-start space-x-4">
                <div className="rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 p-3">
                  <Star className="h-6 w-6 fill-white text-white" />
                </div>
                <div>
                  <p className="text-2xl font-bold text-slate-800">4.9/5.0</p>
                  <p className="text-sm text-slate-600">Based on 2,500+ reviews</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;

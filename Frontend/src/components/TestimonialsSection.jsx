import { testimonials } from '../mock';

import React, { useEffect, useRef, useState } from 'react';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronLeft, ChevronRight, Quote, Star } from 'lucide-react';

import { Button } from './ui/button';

gsap.registerPlugin(ScrollTrigger);

const TestimonialsSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const carouselRef = useRef(null);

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
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (carouselRef.current) {
      gsap.fromTo(carouselRef.current, { opacity: 0, x: 20 }, { opacity: 1, x: 0, duration: 0.5 });
    }
  }, [currentIndex]);

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section
      id="testimonials"
      ref={sectionRef}
      className="relative overflow-hidden bg-gradient-to-b from-slate-50 to-white py-20 md:py-32"
    >
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 h-96 w-96 rounded-full bg-teal-100 opacity-20 blur-3xl"></div>
      <div className="absolute right-1/4 bottom-0 h-96 w-96 rounded-full bg-cyan-100 opacity-20 blur-3xl"></div>

      <div className="relative z-10 container mx-auto px-4">
        {/* Section Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-slate-800 md:text-5xl">
            What Our <span className="text-teal-600">Patients Say</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Real stories from real patients who love their new smiles
          </p>
        </div>

        {/* Testimonial Carousel */}
        <div className="mx-auto max-w-4xl">
          <div ref={carouselRef} className="relative rounded-3xl bg-white p-8 shadow-2xl md:p-12">
            {/* Quote Icon */}
            <div className="absolute top-8 right-8 opacity-10">
              <Quote className="h-24 w-24 text-teal-600" />
            </div>

            {/* Stars */}
            <div className="mb-6 flex justify-center">
              {[...Array(currentTestimonial.rating)].map((_, i) => (
                <Star key={i} className="h-6 w-6 fill-yellow-400 text-yellow-400" />
              ))}
            </div>

            {/* Testimonial Text */}
            <p className="relative z-10 mb-8 text-center text-xl leading-relaxed text-slate-700 md:text-2xl">
              "{currentTestimonial.text}"
            </p>

            {/* Author Info */}
            <div className="text-center">
              <p className="text-lg font-bold text-slate-800">{currentTestimonial.name}</p>
              <p className="text-sm text-slate-600">
                {currentTestimonial.treatment} • {currentTestimonial.date}
              </p>
            </div>

            {/* Navigation Buttons */}
            <div className="mt-8 flex items-center justify-center space-x-4">
              <Button
                onClick={prevTestimonial}
                variant="outline"
                size="icon"
                className="rounded-full border-2 border-teal-600 hover:bg-teal-50"
              >
                <ChevronLeft className="h-5 w-5 text-teal-600" />
              </Button>

              {/* Dots */}
              <div className="flex space-x-2">
                {testimonials.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setCurrentIndex(index)}
                    className={`h-2 w-2 rounded-full transition-all duration-300 ${
                      index === currentIndex ? 'w-8 bg-teal-600' : 'bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>

              <Button
                onClick={nextTestimonial}
                variant="outline"
                size="icon"
                className="rounded-full border-2 border-teal-600 hover:bg-teal-50"
              >
                <ChevronRight className="h-5 w-5 text-teal-600" />
              </Button>
            </div>
          </div>

          {/* All Testimonials Grid */}
          <div className="mt-12 grid gap-6 md:grid-cols-2">
            {testimonials.slice(0, 4).map((testimonial, index) => (
              <div
                key={testimonial.id}
                className="rounded-xl border border-slate-200 bg-white/50 p-6 backdrop-blur-sm transition-all duration-300 hover:border-teal-300 hover:shadow-lg"
              >
                <div className="mb-3 flex items-center">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="mb-4 line-clamp-3 text-slate-700">"{testimonial.text}"</p>
                <p className="font-semibold text-slate-800">{testimonial.name}</p>
                <p className="text-sm text-slate-600">{testimonial.treatment}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default TestimonialsSection;

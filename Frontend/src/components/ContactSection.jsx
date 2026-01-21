import { useToast } from '../hooks/use-toast';
import { contactInfo, workingHours } from '../mock';

import React, { useEffect, useRef } from 'react';

import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Clock, Mail, MapPin, Phone, Send } from 'lucide-react';

import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';

gsap.registerPlugin(ScrollTrigger);

const ContactSection = () => {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const contentRef = useRef(null);
  const { toast } = useToast();

  const [formData, setFormData] = React.useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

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
        contentRef.current.children,
        { y: 60, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          scrollTrigger: {
            trigger: contentRef.current,
            start: 'top 80%',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.email || !formData.message) {
      toast({
        title: 'Missing Information',
        description: 'Please fill in all required fields.',
        variant: 'destructive',
      });
      return;
    }

    console.log('Contact form:', formData);

    toast({
      title: 'Message Sent!',
      description: "We'll get back to you as soon as possible.",
    });

    setFormData({ name: '', email: '', subject: '', message: '' });
  };

  return (
    <section id="contact" ref={sectionRef} className="bg-white py-20 md:py-32">
      <div className="container mx-auto px-4">
        {/* Section Title */}
        <div ref={titleRef} className="mb-16 text-center">
          <h2 className="mb-4 text-4xl font-bold text-slate-800 md:text-5xl">
            Get In <span className="text-teal-600">Touch</span>
          </h2>
          <p className="mx-auto max-w-2xl text-lg text-slate-600">
            Have questions? We're here to help. Reach out to us anytime.
          </p>
        </div>

        <div ref={contentRef} className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-2">
          {/* Contact Information */}
          <div className="space-y-8">
            {/* Contact Cards */}
            <div className="space-y-4">
              <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 p-3">
                    <MapPin className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-bold text-slate-800">Visit Us</h3>
                    <p className="text-slate-600">{contactInfo.address}</p>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 p-3">
                    <Phone className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-bold text-slate-800">Call Us</h3>
                    <a
                      href={`tel:${contactInfo.phone}`}
                      className="text-slate-600 transition-colors hover:text-teal-600"
                    >
                      {contactInfo.phone}
                    </a>
                  </div>
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-gradient-to-br from-slate-50 to-white p-6 transition-all duration-300 hover:shadow-lg">
                <div className="flex items-start space-x-4">
                  <div className="rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 p-3">
                    <Mail className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h3 className="mb-1 font-bold text-slate-800">Email Us</h3>
                    <a
                      href={`mailto:${contactInfo.email}`}
                      className="text-slate-600 transition-colors hover:text-teal-600"
                    >
                      {contactInfo.email}
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Working Hours */}
            <div className="rounded-2xl border border-teal-200 bg-gradient-to-br from-teal-50 to-cyan-50 p-8">
              <div className="mb-4 flex items-center space-x-3">
                <div className="rounded-lg bg-gradient-to-br from-teal-500 to-cyan-600 p-2">
                  <Clock className="h-5 w-5 text-white" />
                </div>
                <h3 className="text-xl font-bold text-slate-800">Working Hours</h3>
              </div>
              <div className="space-y-2 text-slate-700">
                <p className="flex justify-between">
                  <span className="font-medium">Monday - Friday</span>
                  <span>9:00 AM - 6:00 PM</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-medium">Saturday</span>
                  <span>10:00 AM - 4:00 PM</span>
                </p>
                <p className="flex justify-between">
                  <span className="font-medium">Sunday</span>
                  <span className="text-slate-500">Closed</span>
                </p>
              </div>
            </div>

            {/* Map Placeholder */}
            <div className="h-64 overflow-hidden rounded-2xl shadow-lg">
              <div className="flex h-full w-full items-center justify-center bg-slate-200">
                <div className="text-center">
                  <MapPin className="mx-auto mb-2 h-12 w-12 text-slate-400" />
                  <p className="text-slate-500">Map Integration</p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="rounded-2xl bg-white p-8 shadow-xl">
            <h3 className="mb-6 text-2xl font-bold text-slate-800">Send Us a Message</h3>
            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Your Name *</label>
                <Input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  className="h-12"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Email Address *</label>
                <Input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  className="h-12"
                  required
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Subject</label>
                <Input
                  type="text"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  placeholder="How can we help?"
                  className="h-12"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-700">Message *</label>
                <Textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell us more about your inquiry..."
                  rows={5}
                  className="resize-none"
                  required
                />
              </div>

              <Button
                type="submit"
                size="lg"
                className="h-12 w-full bg-gradient-to-r from-teal-500 to-cyan-600 text-white hover:from-teal-600 hover:to-cyan-700"
              >
                <Send className="mr-2 h-4 w-4" />
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactSection;

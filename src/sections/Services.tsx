import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  Search,
  FileText,
  Users,
  TrendingUp,
  MessageSquare,
  Award,
  ArrowRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    icon: Search,
    title: 'Training and Placement',
    description: 'Comprehensive training programs combined with dedicated placement assistance to launch your career.',
    color: 'from-orange-500 to-orange-600',
  },
  {
    icon: FileText,
    title: 'Mini Projects',
    description: 'Hands-on experience with WordPress, digital marketing, graphic design, and other practical mini-projects.',
    color: 'from-amber-500 to-orange-500',
  },
  {
    icon: Users,
    title: 'Software & Mobile App Development',
    description: 'Custom software solutions and engaging mobile applications built with modern technologies.',
    color: 'from-orange-600 to-red-500',
  },
  {
    icon: TrendingUp,
    title: 'Project Management & Outsourcing',
    description: 'Expert oversight for your projects and reliable outsourcing services to scale your operations.',
    color: 'from-red-500 to-orange-500',
  },
  {
    icon: MessageSquare,
    title: 'Technical Consultant',
    description: 'Strategic technical guidance to optimize your IT infrastructure and business processes.',
    color: 'from-orange-500 to-amber-500',
  },
  {
    icon: Award,
    title: 'Skill Development Programs',
    description: 'Targeted programs designed to upgrade your technical and soft skills for the modern workplace.',
    color: 'from-amber-600 to-orange-600',
  },
];

export default function Services() {
  const sectionRef = useRef<HTMLElement>(null);
  const cardsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Header animation
      gsap.fromTo(
        '.services-header',
        { opacity: 0, y: 50 },
        {
          opacity: 1,
          y: 0,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      // Cards animation
      gsap.fromTo(
        '.service-card',
        { opacity: 0, y: 60, scale: 0.95 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: cardsRef.current,
            start: 'top 80%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="services"
      className="relative py-16 sm:py-20 overflow-hidden"
    >
      {/* Background Decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="services-header text-center mb-12">
          <span className="inline-block px-4 py-2 rounded-full bg-orange-500/10 text-orange-500 text-sm font-medium mb-4">
            Our Services
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Everything You Need to
            <br />
            <span className="gradient-text">Advance Your Career</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            From job searching to salary negotiation, we provide comprehensive
            support at every stage of your professional journey.
          </p>
        </div>

        {/* Services Grid */}
        <div
          ref={cardsRef}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          {services.map((service, index) => (
            <div
              key={index}
              className="service-card group relative glass-effect rounded-2xl p-8 hover:border-orange-500/30 transition-all duration-500 hover:-translate-y-2"
            >
              {/* Icon */}
              <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
                <service.icon className="w-7 h-7 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-xl font-semibold text-foreground mb-3">
                {service.title}
              </h3>
              <p className="text-muted-foreground mb-6 leading-relaxed">
                {service.description}
              </p>

              {/* Link */}
              <Button
                variant="ghost"
                onClick={() => {
                  const element = document.querySelector('#contact');
                  if (element) {
                    element.scrollIntoView({ behavior: 'smooth' });
                    // Pre-fill subject if possible, though React state lives in Contact component.
                    // A simple scroll works well for a static SPA feeling.
                  }
                }}
                className="p-0 h-auto text-orange-500 hover:text-orange-600 hover:bg-transparent group/btn z-10 block"
              >
                Learn More
                <ArrowRight className="ml-2 inline-block w-4 h-4 transition-transform group-hover/btn:translate-x-1" />
              </Button>

              {/* Hover Glow */}
              <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-orange-500/0 to-orange-500/0 group-hover:from-orange-500/5 group-hover:to-transparent transition-all duration-500 pointer-events-none" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

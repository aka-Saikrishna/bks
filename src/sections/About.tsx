import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Check, Target, Heart, Zap } from 'lucide-react';

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { value: 50000, suffix: '+', label: 'Candidates Placed' },
  { value: 10000, suffix: '+', label: 'Active Jobs' },
  { value: 500, suffix: '+', label: 'Partner Companies' },
  { value: 95, suffix: '%', label: 'Success Rate' },
];

const values = [
  {
    icon: Target,
    title: 'Precision Matching',
    description: 'We use advanced algorithms to match candidates with the perfect opportunities.',
  },
  {
    icon: Heart,
    title: 'Candidate First',
    description: 'Your career growth is our priority. We advocate for your success.',
  },
  {
    icon: Zap,
    title: 'Fast Results',
    description: 'Average time to placement is 30% faster than industry standard.',
  },
];

function AnimatedCounter({ value, suffix }: { value: number; suffix: string }) {
  const [count, setCount] = useState(0);
  const counterRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const duration = 2000;
            const startTime = Date.now();
            const animate = () => {
              const elapsed = Date.now() - startTime;
              const progress = Math.min(elapsed / duration, 1);
              const easeProgress = 1 - Math.pow(1 - progress, 3);
              setCount(Math.floor(easeProgress * value));
              if (progress < 1) {
                requestAnimationFrame(animate);
              }
            };
            animate();
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.5 }
    );

    if (counterRef.current) {
      observer.observe(counterRef.current);
    }

    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={counterRef} className="text-4xl sm:text-5xl font-bold text-foreground">
      {count.toLocaleString()}{suffix}
    </div>
  );
}

export default function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.about-header',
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

      gsap.fromTo(
        '.stat-item',
        { opacity: 0, y: 40, scale: 0.9 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.6,
          ease: 'back.out(1.7)',
          stagger: 0.1,
          scrollTrigger: {
            trigger: '.stats-grid',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );

      gsap.fromTo(
        '.value-card',
        { opacity: 0, x: -40 },
        {
          opacity: 1,
          x: 0,
          duration: 0.6,
          ease: 'power3.out',
          stagger: 0.15,
          scrollTrigger: {
            trigger: '.values-grid',
            start: 'top 85%',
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
      id="about"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute top-1/2 left-0 w-96 h-96 bg-orange-500/5 rounded-full blur-3xl -translate-y-1/2 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="about-header text-center mb-16">
          <span className="inline-block px-4 py-2 rounded-full bg-orange-500/10 text-orange-500 text-sm font-medium mb-4">
            About Us
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Empowering Careers,
            <br />
            <span className="gradient-text">Transforming Lives</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            For over a decade, BKS Career Growth has been the bridge between 
            talented professionals and their dream careers.
          </p>
        </div>

        {/* Stats */}
        <div className="stats-grid grid grid-cols-2 lg:grid-cols-4 gap-6 mb-20">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="stat-item glass-effect rounded-2xl p-6 text-center hover:border-orange-500/30 transition-colors"
            >
              <AnimatedCounter value={stat.value} suffix={stat.suffix} />
              <div className="text-sm text-muted-foreground mt-2">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left - Values */}
          <div className="values-grid space-y-6">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              Why Choose BKS?
            </h3>
            {values.map((value, index) => (
              <div
                key={index}
                className="value-card flex items-start gap-4 p-4 rounded-xl hover:bg-orange-500/5 transition-colors"
              >
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                  <value.icon className="w-6 h-6 text-orange-500" />
                </div>
                <div>
                  <h4 className="font-semibold text-foreground mb-1">{value.title}</h4>
                  <p className="text-sm text-muted-foreground">{value.description}</p>
                </div>
              </div>
            ))}
          </div>

          {/* Right - Features List */}
          <div className="glass-effect rounded-2xl p-8">
            <h3 className="text-2xl font-bold text-foreground mb-6">
              What We Offer
            </h3>
            <div className="space-y-4">
              {[
                'Personalized career counseling',
                'Resume optimization services',
                'Interview preparation workshops',
                'Direct connections to hiring managers',
                'Salary negotiation guidance',
                'Ongoing career support',
                'Access to exclusive job listings',
                'Professional network expansion',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-3">
                  <div className="w-6 h-6 rounded-full bg-orange-500/10 flex items-center justify-center flex-shrink-0">
                    <Check className="w-4 h-4 text-orange-500" />
                  </div>
                  <span className="text-muted-foreground">{feature}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

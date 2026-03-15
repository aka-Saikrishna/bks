import { useEffect, useRef, useState } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  MapPin,
  Clock,
  DollarSign,
  Briefcase,
  Star,
  Filter,
  Search,
  ChevronRight
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';

gsap.registerPlugin(ScrollTrigger);

const jobs = [
  {
    id: 1,
    title: 'Senior Software Engineer',
    company: 'TechCorp Inc.',
    location: 'San Francisco, CA',
    type: 'Full-time',
    salary: '$120K - $180K',
    experience: '5+ years',
    posted: '2 days ago',
    featured: true,
    tags: ['React', 'Node.js', 'AWS'],
  },
  {
    id: 2,
    title: 'Product Manager',
    company: 'InnovateLabs',
    location: 'New York, NY',
    type: 'Full-time',
    salary: '$130K - $170K',
    experience: '4+ years',
    posted: '3 days ago',
    featured: true,
    tags: ['Product', 'Agile', 'Strategy'],
  },
  {
    id: 3,
    title: 'UX Designer',
    company: 'DesignStudio',
    location: 'Remote',
    type: 'Contract',
    salary: '$90K - $130K',
    experience: '3+ years',
    posted: '1 week ago',
    featured: false,
    tags: ['Figma', 'UI/UX', 'Research'],
  },
  {
    id: 4,
    title: 'Data Scientist',
    company: 'DataDriven Co.',
    location: 'Austin, TX',
    type: 'Full-time',
    salary: '$110K - $160K',
    experience: '3+ years',
    posted: '4 days ago',
    featured: false,
    tags: ['Python', 'ML', 'SQL'],
  },
  {
    id: 5,
    title: 'Marketing Director',
    company: 'GrowthHub',
    location: 'Chicago, IL',
    type: 'Full-time',
    salary: '$100K - $150K',
    experience: '6+ years',
    posted: '5 days ago',
    featured: true,
    tags: ['Strategy', 'Digital', 'Leadership'],
  },
  {
    id: 6,
    title: 'DevOps Engineer',
    company: 'CloudFirst',
    location: 'Seattle, WA',
    type: 'Full-time',
    salary: '$115K - $165K',
    experience: '4+ years',
    posted: '1 day ago',
    featured: false,
    tags: ['Kubernetes', 'Docker', 'CI/CD'],
  },
];

const categories = ['All', 'Engineering', 'Design', 'Product', 'Marketing', 'Data'];

export default function JobBoard() {
  const sectionRef = useRef<HTMLElement>(null);
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.jobs-header',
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
        '.job-card',
        { opacity: 0, y: 40 },
        {
          opacity: 1,
          y: 0,
          duration: 0.5,
          ease: 'power3.out',
          stagger: 0.08,
          scrollTrigger: {
            trigger: '.jobs-grid',
            start: 'top 85%',
            toggleActions: 'play none none reverse',
          },
        }
      );
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const handleApply = (jobTitle: string, company: string) => {
    const subject = encodeURIComponent(`Application for ${jobTitle} at ${company}`);
    const body = encodeURIComponent(
      `Hi BKS Career Growth Team,\n\nI am writing to apply for the ${jobTitle} position at ${company}.\n\nPlease find my resume and details attached.\n\nBest regards,\n[Your Name]`
    );
    window.location.href = `mailto:bkscareergrowth@gmail.com?subject=${subject}&body=${body}`;

    toast.success('Opening Email Client', {
      description: `Drafting application for ${jobTitle}.`
    });
  };

  const handleViewAll = () => {
    setActiveCategory('All');
    setSearchQuery('');
    const element = document.querySelector('#jobs');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    toast.success('Showing all jobs');
  };

  const filteredJobs = jobs.filter(job => {
    const matchesCategory = activeCategory === 'All' ||
      job.tags.some(tag => tag.toLowerCase().includes(activeCategory.toLowerCase()));
    const matchesSearch = job.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      job.company.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <section
      ref={sectionRef}
      id="jobs"
      className="relative py-16 sm:py-20 overflow-hidden"
    >
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-orange-500/5 to-transparent pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="jobs-header text-center mb-10">
          <span className="inline-block px-4 py-2 rounded-full bg-orange-500/10 text-orange-500 text-sm font-medium mb-4">
            Job Board
          </span>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-foreground mb-6">
            Find Your
            <span className="gradient-text"> Dream Job</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Browse thousands of opportunities from top companies.
            Filter by category, location, and experience level.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <div className="relative flex-1">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-muted-foreground" />
            <Input
              placeholder="Search jobs, companies..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-12 h-12 rounded-full border-2 focus:border-orange-500 bg-background/80 backdrop-blur"
            />
          </div>
          <Button
            variant="outline"
            onClick={() => toast.info('Advanced filtering coming soon!')}
            className="h-12 px-6 rounded-full border-2 hover:bg-orange-500/10 hover:border-orange-500"
          >
            <Filter className="w-5 h-5 mr-2" />
            Filters
          </Button>
        </div>

        {/* Categories */}
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {categories.map((category) => (
            <Button
              key={category}
              variant={activeCategory === category ? 'default' : 'outline'}
              size="sm"
              onClick={() => setActiveCategory(category)}
              className={`rounded-full px-5 transition-all duration-300 ${activeCategory === category
                ? 'bg-orange-500 hover:bg-orange-600 text-white'
                : 'hover:bg-orange-500/10 hover:border-orange-500 hover:text-orange-500'
                }`}
            >
              {category}
            </Button>
          ))}
        </div>

        {/* Jobs Grid */}
        <div className="jobs-grid grid grid-cols-1 lg:grid-cols-2 gap-6">
          {filteredJobs.map((job) => (
            <div
              key={job.id}
              className="job-card group glass-effect rounded-2xl p-6 hover:border-orange-500/30 transition-all duration-300 hover:-translate-y-1 cursor-pointer"
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-orange-500 to-orange-600 flex items-center justify-center text-white font-bold text-lg">
                    {job.company.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground group-hover:text-orange-500 transition-colors">
                      {job.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{job.company}</p>
                  </div>
                </div>
                {job.featured && (
                  <Badge className="bg-orange-500/10 text-orange-500 hover:bg-orange-500/20">
                    <Star className="w-3 h-3 mr-1 fill-orange-500" />
                    Featured
                  </Badge>
                )}
              </div>

              <div className="flex flex-wrap gap-3 mb-4">
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Briefcase className="w-4 h-4" />
                  {job.type}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <DollarSign className="w-4 h-4" />
                  {job.salary}
                </div>
                <div className="flex items-center gap-1 text-sm text-muted-foreground">
                  <Clock className="w-4 h-4" />
                  {job.posted}
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex flex-wrap gap-2">
                  {job.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 text-xs rounded-full bg-orange-500/10 text-orange-500"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                <Button
                  size="sm"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleApply(job.title, job.company);
                  }}
                  className="rounded-full bg-orange-500 hover:bg-orange-600 text-white opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  Apply
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Button
            size="lg"
            variant="outline"
            onClick={handleViewAll}
            className="rounded-full px-8 border-2 hover:bg-orange-500/10 hover:border-orange-500 hover:text-orange-500 transition-all"
          >
            View All Jobs
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
        </div>
      </div>
    </section>
  );
}

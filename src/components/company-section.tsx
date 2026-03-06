'use client';

import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import {
  Building2,
  Users,
  Briefcase,
  Newspaper,
  Award,
  Target,
  Heart,
  Lightbulb,
  MapPin,
  Clock,
  ExternalLink,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';

const stats = [
  { label: 'Years in Business', value: '10+' },
  { label: 'Happy Customers', value: '500K+' },
  { label: 'Products Sold', value: '2M+' },
  { label: 'Countries Served', value: '50+' },
];

const values = [
  {
    icon: Target,
    title: 'Quality First',
    description: 'We only sell genuine, high-quality products from trusted manufacturers.',
  },
  {
    icon: Heart,
    title: 'Customer Focused',
    description: 'Your satisfaction is our priority. We go above and beyond to help.',
  },
  {
    icon: Lightbulb,
    title: 'Innovation Driven',
    description: 'We stay ahead of technology trends to bring you the latest products.',
  },
  {
    icon: Users,
    title: 'Community Minded',
    description: 'We support tech education and local maker communities.',
  },
];

const team = [
  { name: 'Reehaz Shrestha', role: 'Founder & CEO', image: '👨‍💻' },
  { name: 'Sarah Johnson', role: 'Head of Operations', image: '👩‍💼' },
  { name: 'Michael Chen', role: 'Lead Developer', image: '👨‍💻' },
  { name: 'Emily Davis', role: 'Customer Success', image: '👩‍💻' },
];

const careers = [
  {
    title: 'Senior Full-Stack Developer',
    department: 'Engineering',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'Product Manager',
    department: 'Product',
    location: 'San Francisco, CA',
    type: 'Full-time',
  },
  {
    title: 'Customer Support Specialist',
    department: 'Support',
    location: 'Remote',
    type: 'Full-time',
  },
  {
    title: 'Marketing Coordinator',
    department: 'Marketing',
    location: 'San Francisco, CA',
    type: 'Full-time',
  },
];

const blogPosts = [
  {
    title: 'Best Gaming GPUs for 2024: Complete Buying Guide',
    excerpt: 'Compare the latest graphics cards and find the perfect GPU for your gaming needs.',
    date: 'January 15, 2024',
    category: 'Buying Guides',
  },
  {
    title: 'DDR5 vs DDR4: Is It Time to Upgrade Your RAM?',
    excerpt: 'A detailed comparison of DDR5 and DDR4 memory to help you make the right choice.',
    date: 'January 10, 2024',
    category: 'Tech Talk',
  },
  {
    title: 'Building the Ultimate Streaming Setup',
    excerpt: 'Everything you need to create a professional streaming setup from scratch.',
    date: 'January 5, 2024',
    category: 'How-To',
  },
];

const pressReleases = [
  {
    title: 'TechGear Pro Expands International Shipping to 20 New Countries',
    date: 'January 12, 2024',
    source: 'Press Release',
  },
  {
    title: 'TechGear Pro Named "Best Tech Retailer 2023" by TechAwards',
    date: 'December 20, 2023',
    source: 'Award',
  },
  {
    title: 'New Partnership Announced with Leading GPU Manufacturer',
    date: 'November 15, 2023',
    source: 'Partnership',
  },
];

export function CompanySection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });

  return (
    <section id="company" className="py-20 md:py-28" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Company
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            About TechGear Pro
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Learn more about our mission, team, and opportunities
          </p>
        </motion.div>

        {/* Quick Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="flex flex-wrap justify-center gap-4 mb-16"
        >
          {[
            { id: 'about', label: 'About Us', icon: Building2 },
            { id: 'careers', label: 'Careers', icon: Briefcase },
            { id: 'blog', label: 'Blog', icon: Newspaper },
            { id: 'press', label: 'Press', icon: Award },
          ].map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-card border hover:border-primary hover:bg-primary/5 transition-colors"
            >
              <item.icon className="h-4 w-4" />
              {item.label}
            </a>
          ))}
        </motion.div>

        {/* About Us Section */}
        <div id="about" className="scroll-mt-24 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Building2 className="h-6 w-6 text-primary" />
                  About Us
                </CardTitle>
                <CardDescription className="text-base">
                  Your trusted partner in PC building since 2014
                </CardDescription>
              </CardHeader>
              <CardContent>
                {/* Stats */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
                  {stats.map((stat, index) => (
                    <div key={index} className="text-center p-4 bg-muted/50 rounded-lg">
                      <p className="text-3xl font-bold text-primary">{stat.value}</p>
                      <p className="text-sm text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>

                {/* Story */}
                <div className="prose prose-gray dark:prose-invert max-w-none mb-8">
                  <p className="text-muted-foreground">
                    <strong className="text-foreground">TechGear Pro</strong> was founded in 2014 by <strong className="text-primary">Reehaz Shrestha</strong>, 
                    a passionate PC enthusiast who saw the need for a reliable, customer-focused retailer in the tech components space. 
                    What started as a small operation in a garage has grown into one of the most trusted destinations for PC builders worldwide.
                  </p>
                  <p className="text-muted-foreground">
                    Our mission is simple: to provide the best selection of PC components and accessories at competitive prices, 
                    backed by exceptional customer service. We believe that everyone deserves access to quality technology, 
                    whether you're building your first gaming rig or upgrading a professional workstation.
                  </p>
                  <p className="text-muted-foreground">
                    Today, we serve over 500,000 customers in more than 50 countries, and we've helped build countless dream PCs. 
                    But we're not stopping there – we continue to innovate and improve, always with our customers in mind.
                  </p>
                </div>

                {/* Values */}
                <div className="mb-8">
                  <h4 className="font-semibold text-lg mb-4">Our Values</h4>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {values.map((value, index) => (
                      <div key={index} className="p-4 border rounded-lg hover:border-primary/50 transition-colors">
                        <div className="inline-flex items-center justify-center w-10 h-10 rounded-lg bg-primary/10 text-primary mb-3">
                          <value.icon className="h-5 w-5" />
                        </div>
                        <h5 className="font-medium mb-1">{value.title}</h5>
                        <p className="text-sm text-muted-foreground">{value.description}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Team */}
                <div>
                  <h4 className="font-semibold text-lg mb-4">Meet Our Leadership Team</h4>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    {team.map((member, index) => (
                      <div key={index} className="text-center p-4 border rounded-lg hover:border-primary/50 transition-colors">
                        <div className="text-4xl mb-2">{member.image}</div>
                        <h5 className="font-medium">{member.name}</h5>
                        <p className="text-sm text-muted-foreground">{member.role}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Careers Section */}
        <div id="careers" className="scroll-mt-24 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Briefcase className="h-6 w-6 text-primary" />
                  Careers
                </CardTitle>
                <CardDescription className="text-base">
                  Join our team and help shape the future of PC building
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="mb-6">
                  <p className="text-muted-foreground">
                    We're always looking for talented individuals who share our passion for technology.
                    At TechGear Pro, you'll work with a dedicated team, enjoy competitive benefits,
                    and have the opportunity to make a real impact.
                  </p>
                </div>

                <div className="space-y-4 mb-6">
                  <h5 className="font-semibold">Open Positions</h5>
                  {careers.map((job, index) => (
                    <div
                      key={index}
                      className="p-4 border rounded-lg hover:border-primary/50 transition-colors cursor-pointer group"
                    >
                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                        <div>
                          <h6 className="font-medium group-hover:text-primary transition-colors">
                            {job.title}
                          </h6>
                          <div className="flex flex-wrap gap-2 mt-1">
                            <Badge variant="secondary" className="text-xs">{job.department}</Badge>
                            <Badge variant="outline" className="text-xs flex items-center gap-1">
                              <MapPin className="h-3 w-3" /> {job.location}
                            </Badge>
                            <Badge variant="outline" className="text-xs">{job.type}</Badge>
                          </div>
                        </div>
                        <Button size="sm" variant="outline" className="shrink-0">
                          Apply Now
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    Don't see a position that fits? We're always interested in hearing from talented individuals.
                    Send your resume to <a href="mailto:careers@techgearpro.com" className="text-primary hover:underline">careers@techgearpro.com</a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Blog Section */}
        <div id="blog" className="scroll-mt-24 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Newspaper className="h-6 w-6 text-primary" />
                  Blog
                </CardTitle>
                <CardDescription className="text-base">
                  Tech tips, buying guides, and industry news
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-3 gap-4 mb-6">
                  {blogPosts.map((post, index) => (
                    <div
                      key={index}
                      className="group cursor-pointer"
                    >
                      <div className="p-4 border rounded-lg hover:border-primary/50 transition-colors h-full">
                        <Badge variant="secondary" className="mb-2">{post.category}</Badge>
                        <h5 className="font-semibold mb-2 group-hover:text-primary transition-colors line-clamp-2">
                          {post.title}
                        </h5>
                        <p className="text-sm text-muted-foreground mb-3 line-clamp-2">
                          {post.excerpt}
                        </p>
                        <p className="text-xs text-muted-foreground">{post.date}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <Button variant="outline" className="w-full">
                  View All Articles
                  <ExternalLink className="h-4 w-4 ml-2" />
                </Button>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Press Section */}
        <div id="press" className="scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-2xl">
                  <Award className="h-6 w-6 text-primary" />
                  Press
                </CardTitle>
                <CardDescription className="text-base">
                  Latest news and media coverage
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4 mb-6">
                  {pressReleases.map((release, index) => (
                    <div
                      key={index}
                      className="p-4 border rounded-lg hover:border-primary/50 transition-colors cursor-pointer group"
                    >
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <Badge variant="outline" className="mb-2">{release.source}</Badge>
                          <h5 className="font-medium group-hover:text-primary transition-colors">
                            {release.title}
                          </h5>
                          <p className="text-sm text-muted-foreground mt-1">{release.date}</p>
                        </div>
                        <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-primary shrink-0 mt-1" />
                      </div>
                    </div>
                  ))}
                </div>

                <div className="p-4 bg-muted/50 rounded-lg">
                  <h5 className="font-medium mb-2">Media Inquiries</h5>
                  <p className="text-sm text-muted-foreground">
                    For press and media inquiries, please contact our PR team at{' '}
                    <a href="mailto:press@techgearpro.com" className="text-primary hover:underline">
                      press@techgearpro.com
                    </a>
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

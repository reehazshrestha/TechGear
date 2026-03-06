'use client';

import { motion, useInView } from 'framer-motion';
import { useRef, useState } from 'react';
import {
  MessageCircle,
  HelpCircle,
  Truck,
  RotateCcw,
  Shield,
  ChevronDown,
  Mail,
  Phone,
  MapPin,
  Clock,
} from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';

const supportItems = [
  {
    id: 'contact',
    icon: MessageCircle,
    title: 'Contact Us',
    description: 'Get in touch with our support team',
  },
  {
    id: 'faqs',
    icon: HelpCircle,
    title: 'FAQs',
    description: 'Frequently asked questions',
  },
  {
    id: 'shipping',
    icon: Truck,
    title: 'Shipping Info',
    description: 'Delivery options and timelines',
  },
  {
    id: 'returns',
    icon: RotateCcw,
    title: 'Returns',
    description: 'Our return policy',
  },
  {
    id: 'warranty',
    icon: Shield,
    title: 'Warranty',
    description: 'Product warranty information',
  },
];

const faqs = [
  {
    question: 'What payment methods do you accept?',
    answer: 'We accept all major credit cards (Visa, MasterCard, American Express), PayPal, Apple Pay, Google Pay, and bank transfers. All payments are processed securely through our encrypted payment gateway.',
  },
  {
    question: 'How long does shipping take?',
    answer: 'Standard shipping takes 3-5 business days within the continental US. Express shipping (1-2 business days) is available for an additional fee. International shipping typically takes 7-14 business days depending on the destination.',
  },
  {
    question: 'Do you offer international shipping?',
    answer: 'Yes! We ship to over 50 countries worldwide. International shipping rates and delivery times vary by location. You can see the exact shipping cost and estimated delivery time at checkout.',
  },
  {
    question: 'What is your return policy?',
    answer: 'We offer a 30-day return policy for most products. Items must be in original condition with all packaging and accessories. Some products like software, opened consumables, and personalized items are non-returnable.',
  },
  {
    question: 'How do I track my order?',
    answer: 'Once your order ships, you\'ll receive an email with a tracking number. You can also log into your account to view order status and tracking information in the "My Orders" section.',
  },
  {
    question: 'Do you price match?',
    answer: 'Yes! We offer price matching on identical items from authorized retailers. Contact our support team with proof of the lower price, and we\'ll match it if the item is in stock.',
  },
  {
    question: 'Are all products genuine and authentic?',
    answer: 'Absolutely. We only sell genuine, brand-new products from authorized manufacturers and distributors. Every product comes with full manufacturer warranty and documentation.',
  },
  {
    question: 'How can I contact customer support?',
    answer: 'You can reach our support team via email at support@techgearpro.com, by phone at +1 (555) 123-4567 (Mon-Fri 9AM-6PM EST), or through the contact form below.',
  },
];

const shippingInfo = [
  { method: 'Standard Shipping', time: '3-5 business days', cost: 'Free on orders over $50', details: '$5.99 for orders under $50' },
  { method: 'Express Shipping', time: '1-2 business days', cost: '$12.99', details: 'Available for most locations' },
  { method: 'Next Day Delivery', time: 'Next business day', cost: '$24.99', details: 'Order by 2PM EST' },
  { method: 'International Shipping', time: '7-14 business days', cost: 'Varies by location', details: 'Calculated at checkout' },
];

export function SupportSection() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const [contactForm, setContactForm] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate form submission
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="support" className="py-20 md:py-28 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Support
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            How Can We Help?
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            We're here to assist you with any questions or concerns
          </p>
        </motion.div>

        {/* Support Options Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-16"
        >
          {supportItems.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById(item.id)?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group"
            >
              <Card className="h-full hover:shadow-lg transition-all hover:border-primary/50 cursor-pointer">
                <CardContent className="p-4 text-center">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-primary/10 text-primary mb-3 group-hover:scale-110 transition-transform">
                    <item.icon className="h-6 w-6" />
                  </div>
                  <h3 className="font-semibold mb-1">{item.title}</h3>
                  <p className="text-xs text-muted-foreground">{item.description}</p>
                </CardContent>
              </Card>
            </a>
          ))}
        </motion.div>

        {/* Contact Us Section */}
        <div id="contact" className="scroll-mt-24 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MessageCircle className="h-5 w-5 text-primary" />
                  Contact Us
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-8">
                  {/* Contact Info */}
                  <div className="space-y-6">
                    <div>
                      <h4 className="font-semibold mb-4">Get In Touch</h4>
                      <p className="text-muted-foreground mb-6">
                        Have a question or need assistance? Our team is here to help.
                        Fill out the form and we'll get back to you within 24 hours.
                      </p>
                    </div>
                    <div className="space-y-4">
                      <div className="flex items-start gap-3">
                        <Mail className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-medium">Email</p>
                          <a href="mailto:support@techgearpro.com" className="text-muted-foreground hover:text-primary">
                            support@techgearpro.com
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Phone className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-medium">Phone</p>
                          <a href="tel:+15551234567" className="text-muted-foreground hover:text-primary">
                            +1 (555) 123-4567
                          </a>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <MapPin className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-medium">Address</p>
                          <p className="text-muted-foreground">
                            123 Tech Street, Silicon Valley, CA 94025
                          </p>
                        </div>
                      </div>
                      <div className="flex items-start gap-3">
                        <Clock className="h-5 w-5 text-primary mt-0.5" />
                        <div>
                          <p className="font-medium">Business Hours</p>
                          <p className="text-muted-foreground">
                            Monday - Friday: 9AM - 6PM EST
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Contact Form */}
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="name">Name</Label>
                        <Input
                          id="name"
                          value={contactForm.name}
                          onChange={(e) => setContactForm({ ...contactForm, name: e.target.value })}
                          placeholder="Your name"
                          required
                        />
                      </div>
                      <div>
                        <Label htmlFor="email">Email</Label>
                        <Input
                          id="email"
                          type="email"
                          value={contactForm.email}
                          onChange={(e) => setContactForm({ ...contactForm, email: e.target.value })}
                          placeholder="your@email.com"
                          required
                          suppressHydrationWarning
                        />
                      </div>
                    </div>
                    <div>
                      <Label htmlFor="subject">Subject</Label>
                      <Input
                        id="subject"
                        value={contactForm.subject}
                        onChange={(e) => setContactForm({ ...contactForm, subject: e.target.value })}
                        placeholder="How can we help?"
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="message">Message</Label>
                      <Textarea
                        id="message"
                        value={contactForm.message}
                        onChange={(e) => setContactForm({ ...contactForm, message: e.target.value })}
                        placeholder="Tell us more about your inquiry..."
                        rows={4}
                        required
                      />
                    </div>
                    <Button type="submit" className="w-full">
                      {submitted ? 'Message Sent!' : 'Send Message'}
                    </Button>
                  </form>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* FAQs Section */}
        <div id="faqs" className="scroll-mt-24 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.3 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <HelpCircle className="h-5 w-5 text-primary" />
                  Frequently Asked Questions
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Accordion type="single" collapsible className="w-full">
                  {faqs.map((faq, index) => (
                    <AccordionItem key={index} value={`item-${index}`}>
                      <AccordionTrigger className="text-left">
                        {faq.question}
                      </AccordionTrigger>
                      <AccordionContent className="text-muted-foreground">
                        {faq.answer}
                      </AccordionContent>
                    </AccordionItem>
                  ))}
                </Accordion>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Shipping Info Section */}
        <div id="shipping" className="scroll-mt-24 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.4 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="h-5 w-5 text-primary" />
                  Shipping Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="overflow-x-auto">
                  <table className="w-full">
                    <thead>
                      <tr className="border-b">
                        <th className="text-left py-3 px-4 font-semibold">Method</th>
                        <th className="text-left py-3 px-4 font-semibold">Delivery Time</th>
                        <th className="text-left py-3 px-4 font-semibold">Cost</th>
                        <th className="text-left py-3 px-4 font-semibold hidden md:table-cell">Details</th>
                      </tr>
                    </thead>
                    <tbody>
                      {shippingInfo.map((item, index) => (
                        <tr key={index} className="border-b last:border-0">
                          <td className="py-3 px-4 font-medium">{item.method}</td>
                          <td className="py-3 px-4 text-muted-foreground">{item.time}</td>
                          <td className="py-3 px-4 text-primary font-medium">{item.cost}</td>
                          <td className="py-3 px-4 text-muted-foreground hidden md:table-cell">{item.details}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <div className="mt-6 p-4 bg-muted/50 rounded-lg">
                  <p className="text-sm text-muted-foreground">
                    <strong>Note:</strong> Orders placed before 2PM EST on business days are typically shipped the same day.
                    Delivery times are estimates and may vary during peak seasons or due to unforeseen circumstances.
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Returns Section */}
        <div id="returns" className="scroll-mt-24 mb-16">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.5 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <RotateCcw className="h-5 w-5 text-primary" />
                  Returns Policy
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2">30-Day Return Policy</h4>
                    <p className="text-muted-foreground">
                      We want you to be completely satisfied with your purchase. If you're not happy with your order,
                      you can return it within 30 days of delivery for a full refund or exchange.
                    </p>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div className="p-4 bg-green-500/10 rounded-lg">
                      <h5 className="font-semibold text-green-600 mb-2">✓ Eligible for Return</h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Products in original condition</li>
                        <li>• All original packaging included</li>
                        <li>• All accessories and manuals present</li>
                        <li>• Within 30 days of delivery</li>
                        <li>• Proof of purchase available</li>
                      </ul>
                    </div>
                    <div className="p-4 bg-red-500/10 rounded-lg">
                      <h5 className="font-semibold text-red-600 mb-2">✗ Not Eligible for Return</h5>
                      <ul className="text-sm text-muted-foreground space-y-1">
                        <li>• Opened software or digital products</li>
                        <li>• Personalized/custom products</li>
                        <li>• Products with removed serial numbers</li>
                        <li>• Items damaged by misuse</li>
                        <li>• After 30 days of delivery</li>
                      </ul>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">How to Initiate a Return</h4>
                    <ol className="text-muted-foreground space-y-2 list-decimal list-inside">
                      <li>Contact our support team or log into your account</li>
                      <li>Select the order and items you wish to return</li>
                      <li>Choose your reason for return</li>
                      <li>Print the prepaid return shipping label</li>
                      <li>Pack items securely and drop off at any carrier location</li>
                      <li>Refund will be processed within 5-7 business days of receipt</li>
                    </ol>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>

        {/* Warranty Section */}
        <div id="warranty" className="scroll-mt-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={isInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.6 }}
          >
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Shield className="h-5 w-5 text-primary" />
                  Warranty Information
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-2">Manufacturer Warranty</h4>
                    <p className="text-muted-foreground">
                      All products sold by TechGear Pro come with the original manufacturer's warranty.
                      Warranty periods vary by manufacturer and product type. Here's a general overview:
                    </p>
                  </div>

                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { category: 'Graphics Cards', warranty: '3 Years' },
                      { category: 'Processors', warranty: '3 Years' },
                      { category: 'Memory (RAM)', warranty: 'Lifetime' },
                      { category: 'Storage (SSD/HDD)', warranty: '2-5 Years' },
                      { category: 'Keyboards & Mice', warranty: '1-2 Years' },
                      { category: 'Monitors', warranty: '3 Years' },
                    ].map((item, index) => (
                      <div key={index} className="p-4 bg-muted/50 rounded-lg text-center">
                        <p className="font-medium">{item.category}</p>
                        <p className="text-primary font-semibold">{item.warranty}</p>
                      </div>
                    ))}
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">Extended Warranty</h4>
                    <p className="text-muted-foreground">
                      We offer extended warranty plans for most products at checkout. These plans provide
                      additional coverage beyond the manufacturer warranty, including accidental damage protection.
                    </p>
                  </div>

                  <div>
                    <h4 className="font-semibold mb-2">How to Claim Warranty</h4>
                    <ol className="text-muted-foreground space-y-2 list-decimal list-inside">
                      <li>Contact our support team with your order number</li>
                      <li>Describe the issue you're experiencing</li>
                      <li>Our team will help troubleshoot or initiate a warranty claim</li>
                      <li>If approved, we'll arrange for repair, replacement, or refund</li>
                    </ol>
                  </div>

                  <div className="p-4 bg-primary/10 rounded-lg">
                    <p className="text-sm">
                      <strong>Need help with a warranty claim?</strong> Contact our support team at{' '}
                      <a href="mailto:warranty@techgearpro.com" className="text-primary hover:underline">
                        warranty@techgearpro.com
                      </a>
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

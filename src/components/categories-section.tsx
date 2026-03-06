'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { useFilterStore } from '@/store/filter-store';

interface Category {
  id: string;
  name: string;
  slug: string;
  image: string | null;
  description: string | null;
  _count: {
    products: number;
  };
}

export function CategoriesSection() {
  const [categories, setCategories] = useState<Category[]>([]);
  const [loading, setLoading] = useState(true);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: '-100px' });
  const { setCategory, selectedCategory } = useFilterStore();

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const response = await fetch('/api/categories');
        const data = await response.json();
        setCategories(data);
      } catch (error) {
        console.error('Error fetching categories:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchCategories();
  }, []);

  const handleCategoryClick = (slug: string) => {
    setCategory(slug === selectedCategory ? null : slug);
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.5,
      },
    },
  };

  return (
    <section id="categories" className="py-20 md:py-28 bg-muted/30" ref={ref}>
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="text-center mb-12 md:mb-16"
        >
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Categories
          </span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4">
            Browse by Category
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Find exactly what you need from our wide selection of PC components and accessories
          </p>
        </motion.div>

        {/* Categories Grid */}
        {loading ? (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="aspect-square rounded-2xl bg-muted animate-pulse"
              />
            ))}
          </div>
        ) : (
          <motion.div
            variants={containerVariants}
            initial="hidden"
            animate={isInView ? 'visible' : 'hidden'}
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6"
          >
            {categories.map((category) => (
              <motion.div key={category.id} variants={itemVariants}>
                <Card
                  className={`group relative overflow-hidden border-0 bg-card hover:shadow-xl transition-all duration-300 cursor-pointer ${
                    selectedCategory === category.slug ? 'ring-2 ring-primary shadow-xl' : ''
                  }`}
                  onClick={() => handleCategoryClick(category.slug)}
                >
                  <CardContent className="p-0">
                    <div className="aspect-square relative overflow-hidden">
                      <div className="absolute inset-0 bg-gradient-to-br from-primary/20 to-primary/5" />
                      <div className="absolute inset-0 flex flex-col items-center justify-center p-4 text-center">
                        <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-4 group-hover:scale-110 transition-transform ${
                          selectedCategory === category.slug ? 'bg-primary text-primary-foreground' : 'bg-primary/10'
                        }`}>
                          <span className="text-3xl">
                            {category.slug === 'graphics-cards' && '🎮'}
                            {category.slug === 'processors' && '⚡'}
                            {category.slug === 'memory' && '💾'}
                            {category.slug === 'storage' && '💿'}
                            {category.slug === 'keyboards' && '⌨️'}
                            {category.slug === 'mice' && '🖱️'}
                            {category.slug === 'monitors' && '🖥️'}
                            {category.slug === 'cooling' && '❄️'}
                          </span>
                        </div>
                        <h3 className="font-semibold text-lg mb-1">{category.name}</h3>
                        <p className="text-sm text-muted-foreground mb-2">
                          {category._count.products} products
                        </p>
                        <span className={`inline-flex items-center text-sm transition-opacity ${
                          selectedCategory === category.slug ? 'text-primary' : 'text-primary opacity-0 group-hover:opacity-100'
                        }`}>
                          {selectedCategory === category.slug ? 'Selected' : 'View All'} <ArrowRight className="ml-1 h-3 w-3" />
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </section>
  );
}

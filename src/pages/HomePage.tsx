import React, { useEffect } from 'react';
import { Hero } from '../components/home/Hero';
import { ProblemSolution } from '../components/home/ProblemSolution';
import { Product3DViewer } from '../components/product/Product3DViewer';
import { ProductShowcase } from '../components/home/ProductShowcase';
import { Features } from '../components/home/Features';
import { HowItWorks } from '../components/home/HowItWorks';
import { BenefitsComparison } from '../components/home/BenefitsComparison';
import { ProductPurchaseCard } from '../components/home/ProductPurchaseCard';
import { LifestyleShowcase } from '../components/home/LifestyleShowcase';
import { Testimonials } from '../components/home/Testimonials';
import { FaqSection } from '../components/home/FaqSection';
import { Newsletter } from '../components/home/Newsletter';

export const HomePage: React.FC = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <main>
      <Hero />
      <ProblemSolution />
      <div className="py-12 bg-background border-b border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Product3DViewer />
        </div>
      </div>
      <ProductShowcase />
      <Features />
      <HowItWorks />
      <BenefitsComparison />
      <ProductPurchaseCard />
      <LifestyleShowcase />
      <Testimonials />
      <FaqSection />
      <Newsletter />
    </main>
  );
};


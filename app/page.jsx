import HeroSection from '@/components/hero';
import RobotShowcase from '@/components/robot-showcase';
import { LandingSections } from '@/components/landing-sections';
import { features } from '@/data/features';
import { howItWorks } from '@/data/howItWork';
import { testimonial } from '@/data/testimonials';
import { faqs } from '@/data/faqs';

export default function LandingPage() {
  return (
    <div className="relative">
      <div className="grid-background" />
      <HeroSection />
      <RobotShowcase />
      <LandingSections
        features={features}
        howItWorks={howItWorks}
        testimonials={testimonial}
        faqs={faqs}
      />
    </div>
  );
}

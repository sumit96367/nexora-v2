import HeroSection from '@/components/hero';
import RobotShowcase from '@/components/robot-showcase';
import { Button } from "@/components/ui/button";
import { features } from '@/data/features';
import { Card, CardContent } from "@/components/ui/card";
import { howItWorks } from '@/data/howItWork';
import { testimonial } from '@/data/testimonials';
import Image from 'next/image';
import { faqs } from '@/data/faqs';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { ArrowRight, CheckCircle2, Star, Sparkles } from "lucide-react";
import Link from 'next/link'; 

export default function LandingPage() {
  return (
    <div className="relative">
      <div className="grid-background"></div>

      <HeroSection />
      
      <RobotShowcase />
      
      {/* Features Section */}
      <section className='w-full py-24 bg-background/50 backdrop-blur-sm relative overflow-hidden'> 
        <div className="absolute top-0 right-0 w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[120px]" />
        <div className='container mx-auto px-4 md:px-6 relative z-10'>
          <div className="text-center mb-16">
            <h2 className='text-sm font-bold text-primary uppercase tracking-widest mb-4 flex items-center justify-center gap-2'>
              <Sparkles className="w-4 h-4" /> Why Choose Us
            </h2>
            <h3 className='text-3xl md:text-5xl font-bold tracking-tighter'>
              Powerful Features for Your Career Growth
            </h3>
          </div>
          
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto'>
            {features.map((feature, index) => (
              <Card
                key={index}
                className='group border-2 border-border/50 bg-card/50 hover:border-primary/50 hover:bg-card transition-all duration-500 shadow-sm hover:shadow-2xl hover:-translate-y-2 rounded-3xl overflow-hidden'
              >
                <CardContent className='pt-10 pb-8 px-6 text-center flex flex-col items-center'>
                  <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-950/30 rounded-2xl group-hover:scale-110 transition-transform duration-500">
                    {feature.icon}
                  </div>
                  <h3 className='text-xl font-bold mb-3'>
                    {feature.title}
                  </h3>
                  <p className='text-muted-foreground leading-relaxed'>{feature.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className='w-full py-20 bg-slate-900 border-y border-white/5'> 
        <div className='container mx-auto px-4 md:px-6'>
          <div className='grid grid-cols-2 lg:grid-cols-4 gap-12 max-w-6xl mx-auto'>
            {[
              { label: "Industries Covered", value: "50+" },
              { label: "Interview Questions", value: "1000+" },
              { label: "Success Rate", value: "90%" },
              { label: "AI Support", value: "24/7" },
            ].map((stat, i) => (
              <div key={i} className='flex flex-col items-center justify-center space-y-3'>
                <h3 className='text-4xl md:text-5xl font-bold bg-gradient-to-r from-emerald-400 to-teal-300 bg-clip-text text-transparent'>
                  {stat.value}
                </h3>
                <p className='text-slate-400 font-medium uppercase tracking-wider text-sm'>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section className='w-full py-24'> 
        <div className='container mx-auto px-4 md:px-6'>
          <div className='text-center max-w-3xl mx-auto mb-20'>
            <h2 className='text-sm font-bold text-primary uppercase tracking-widest mb-4'>The Roadmap</h2>
            <h3 className='text-4xl md:text-5xl font-bold mb-6'>How It Works</h3>
            <p className='text-muted-foreground text-lg italic'>
              Four simple steps to accelerate your career growth with Sensai.
            </p>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 max-w-7xl mx-auto relative'>
            <div className="hidden lg:block absolute top-[2.5rem] left-[10%] right-[10%] h-0.5 bg-border/50 z-0" />
            
            {howItWorks.map((item, index) => (
              <div key={index} className='flex flex-col items-center justify-center space-y-6 relative z-10 group'>
                <div className='w-20 h-20 rounded-3xl bg-emerald-50 dark:bg-emerald-950/30 border-2 border-emerald-100 dark:border-emerald-900/50 flex items-center justify-center group-hover:bg-primary transition-all duration-500 group-hover:scale-110 shadow-lg'>
                  <div className="text-primary group-hover:text-white transition-colors duration-500">
                    {item.icon}
                  </div>
                </div>
                <div className="text-center">
                  <h3 className='font-bold text-xl mb-3'>{item.title}</h3>
                  <p className='text-muted-foreground leading-relaxed'>{item.description}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className='w-full py-24 bg-muted/30 backdrop-blur-md relative'> 
        <div className="absolute bottom-0 left-0 w-[400px] h-[400px] bg-emerald-500/5 rounded-full blur-[150px]" />
        <div className='container mx-auto px-4 md:px-6 relative z-10'>
          <div className="text-center mb-16">
            <h2 className='text-sm font-bold text-primary uppercase tracking-widest mb-4'>Success Stories</h2>
            <h3 className='text-3xl md:text-5xl font-bold tracking-tighter'>What Our Users Say</h3>
          </div>

          <div className='grid grid-cols-1 md:grid-cols-3 gap-8 max-w-7xl mx-auto'>
            {testimonial.map((t, index) => (
              <Card key={index} className='bg-card/50 border-border/50 rounded-3xl overflow-hidden hover:shadow-xl transition-shadow duration-300'>
                <CardContent className='pt-8 pb-10 px-8'>
                  <div className='flex flex-col space-y-6'>
                    <div className='flex items-center space-x-4'>
                      <div className='relative h-14 w-14 flex-shrink-0'> 
                        <Image
                          width={56}
                          height={56}
                          src={t.image}
                          alt={t.author}
                          className='rounded-full object-cover border-2 border-primary'
                        />
                         <div className="absolute -bottom-1 -right-1 bg-primary p-1 rounded-full text-white">
                            <Star className="w-3 h-3 fill-white" />
                         </div>
                      </div>
                      <div>
                        <p className='font-bold text-lg'>{t.author}</p>
                        <p className='text-sm text-muted-foreground'>{t.role}</p>
                        <p className='text-sm font-semibold text-primary'>{t.company}</p>
                      </div>
                    </div>
                    <blockquote className="relative">
                      <p className='text-muted-foreground italic leading-loose'>
                        &quot;{t.quote}&quot;
                      </p>
                    </blockquote>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>
      
      {/* FAQ Section */}
      <section className='w-full py-24'> 
        <div className='container mx-auto px-4 md:px-6'>
          <div className='text-center max-w-3xl mx-auto mb-16'>
            <h2 className='text-3xl md:text-5xl font-bold mb-4'>Frequently Asked Questions</h2>
            <p className='text-muted-foreground text-lg'>
              Find answers to common questions about Sensai and how it can help you.
            </p>
          </div>
          <div className='max-w-4xl mx-auto'>
            <Accordion type="single" collapsible className="w-full space-y-4">
              {faqs.map((faq, index) => (
                <AccordionItem key={index} value={`item-${index}`} className="border-border/50 bg-card/30 rounded-2xl px-6">
                  <AccordionTrigger className="hover:no-underline font-bold text-lg py-6 text-left">
                    {faq.question}
                  </AccordionTrigger>
                  <AccordionContent className="text-muted-foreground text-lg leading-relaxed pb-6">
                    {faq.answer}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className='w-full py-32 px-4'> 
        <div className='max-w-6xl mx-auto bg-slate-900 rounded-[40px] relative overflow-hidden group shadow-[0_50px_100px_-20px_rgba(16,185,129,0.2)]'>
          <div className="absolute top-0 right-0 w-[400px] h-[400px] bg-primary/10 rounded-full blur-[100px] group-hover:scale-125 transition-transform duration-700" />
          <div className='flex flex-col py-20 px-8 items-center justify-center space-y-8 text-center max-w-4xl mx-auto relative z-10'>
            <h2 className='text-4xl md:text-6xl font-bold tracking-tight text-white'>
              Ready to Accelerate Your Career?
            </h2>
            <p className='mx-auto max-w-[600px] text-slate-400 md:text-xl leading-relaxed'>
              Join Sensai today and unlock the full potential of your career with
              AI-powered tools and insights.
            </p>
            <Link href='/dashboard' passHref>
              <Button
                size="lg"
                className="h-14 px-12 rounded-2xl font-bold text-lg shadow-2xl bg-primary hover:scale-105 transition-all text-white"
              >
                Start Your Journey <ArrowRight className='ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform'/>
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

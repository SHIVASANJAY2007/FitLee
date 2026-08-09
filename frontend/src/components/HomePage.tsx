import React from 'react';
import { Zap, Trophy, Brain, ArrowRight, Dumbbell, Gem, Flame, Shield, Users, Activity } from 'lucide-react';
import { TextReveal } from './ui/TextReveal';
import { WordRotate } from './ui/WordRotate';
import { BlurFade } from './ui/BlurFade';
import { Stagger, StaggerItem } from './ui/Stagger';
import { NumberTicker } from './ui/NumberTicker';
import { Marquee } from './ui/Marquee';
import { MagneticButton } from './ui/MagneticButton';
import { ScrambleText } from './ui/ScrambleText';
import { TiltCard } from './ui/TiltCard';
import { Typewriter } from './ui/Typewriter';
import { StreakFlame } from './ui/StreakFlame';

const HomePage = () => {
  const features = [
    {
      icon: Brain,
      title: 'AI-Powered Guidance',
      description: 'Get personalized workout and nutrition advice from our advanced AI trained on real fitness data.'
    },
    {
      icon: Trophy,
      title: 'NFT Rewards',
      description: 'Earn unique NFT badges for achieving milestones and maintaining consistent progress.'
    },
    {
      icon: Zap,
      title: 'Gamified Experience',
      description: 'Track progress, unlock achievements, and stay motivated with our engaging gamification system.'
    }
  ];

  const stats = [
    { label: 'Athletes', value: 10000, suffix: '+', icon: Users },
    { label: 'Workouts Completed', value: 1000000, suffix: '+', icon: Dumbbell },
    { label: 'NFT Rewards Earned', value: 50000, suffix: '+', icon: Gem },
    { label: 'Avg. Consistency', value: 94, suffix: '%', icon: Activity }
  ];

  const marqueeItems = [
    { icon: Brain, text: 'AI GUIDANCE' },
    { icon: Trophy, text: 'NFT REWARDS' },
    { icon: Zap, text: 'GAMIFIED PROGRESS' },
    { icon: Flame, text: 'REAL-TIME COACHING' },
    { icon: Shield, text: 'PERFECT FORM TRACKING' },
    { icon: Dumbbell, text: 'ELITE WORKOUT PLANS' }
  ];

  const motivationQuotes = [
    'THE BODY ACHIEVES WHAT THE MIND BELIEVES.',
    'DISCOMFORT IS THE CURRENCY OF GREATNESS.',
    'STRENGTH ISN\'T GIVEN. IT\'S EARNED. SET AFTER SET.',
    'ONE MORE REP. THEN ONE MORE. THEN ONE MORE.',
    'THE PAIN YOU FEEL TODAY IS THE POWER YOU FEEL TOMORROW.'
  ];

  return (
    <div className="min-h-screen">
      {/* Hero — bold block, no gradients or glow blobs */}
      <section className="bg-background border-b-2 border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 lg:py-32">
          <div className="max-w-4xl">
            <BlurFade delay={0}>
              <p className="inline-block bg-primary text-primary-foreground font-bold uppercase tracking-widest text-sm px-3 py-1 mb-6">
                <ScrambleText text="AI-Driven Fitness" />
              </p>
            </BlurFade>
            <TextReveal
              as="h1"
              text="FIT-LEE"
              className="display-lg text-6xl md:text-8xl text-foreground mb-4"
            />
            <BlurFade delay={0.15}>
              <div className="display-lg text-3xl md:text-5xl text-primary mb-6 h-14 md:h-20">
                <WordRotate words={['TRAIN HARDER', 'RECOVER SMARTER', 'LEVEL UP FASTER', 'EARN REWARDS']} />
              </div>
            </BlurFade>
            <BlurFade delay={0.25}>
              <p className="text-xl md:text-2xl text-gray-300 mb-10 max-w-2xl leading-relaxed">
                Revolutionizing fitness with AI-driven guidance, gamified progress tracking, and NFT rewards.
                Your legendary fitness journey starts here.
              </p>
            </BlurFade>
            <BlurFade delay={0.35}>
              <div className="flex flex-wrap gap-4">
                <MagneticButton className="px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wider rounded hover:bg-primary-glow transition-colors duration-150 shadow-primary">
                  Start Training
                </MagneticButton>
                <MagneticButton className="px-8 py-4 bg-card border-2 border-border text-foreground font-bold uppercase tracking-wider rounded hover:border-primary hover:text-primary transition-colors duration-150">
                  Explore Features
                </MagneticButton>
              </div>
            </BlurFade>
          </div>
        </div>
      </section>

      {/* Marquee strip — constant linear motion (magicui marquee) */}
      <section className="bg-card border-b border-border overflow-hidden">
        <Marquee duration={30} pauseOnHover>
          {marqueeItems.map((item) => {
            const Icon = item.icon;
            return (
              <span key={item.text} className="flex items-center gap-3 px-4 text-lg md:text-xl font-semibold uppercase tracking-wider text-foreground">
                <Icon className="w-5 h-5 text-primary" />
                {item.text}
              </span>
            );
          })}
        </Marquee>
      </section>

      {/* Stats band — animated counters (magicui number-ticker) */}
      <section className="py-16 border-b-2 border-primary">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Stagger className="grid grid-cols-2 lg:grid-cols-4 gap-8" stagger={0.08}>
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <StaggerItem key={stat.label} className="text-center">
                  <div className="w-12 h-12 bg-primary flex items-center justify-center mx-auto mb-4">
                    <Icon className="w-6 h-6 text-primary-foreground" />
                  </div>
                  <div className="text-3xl md:text-5xl font-bold text-foreground">
                    <NumberTicker value={stat.value} />{stat.suffix}
                  </div>
                  <div className="text-sm text-muted-foreground uppercase tracking-wide mt-1">{stat.label}</div>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Features — tilt cards with color-shift hover (react-bits tilt) */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <TextReveal
              as="h2"
              text="Revolutionary Features"
              className="display-lg text-4xl md:text-6xl text-foreground mb-4"
            />
            <BlurFade delay={0.2}>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto">
                Combining cutting-edge AI technology with blockchain rewards to create the ultimate fitness experience.
              </p>
            </BlurFade>
          </div>

          <Stagger className="grid md:grid-cols-3 gap-8" stagger={0.09}>
            {features.map((feature, index) => {
              const Icon = feature.icon;
              return (
                <StaggerItem key={index} className="h-full">
                  <TiltCard className="h-full" maxTilt={8}>
                    <div className="group h-full p-8 bg-card border-2 border-border hover:border-primary transition-colors duration-200">
                      <div className="w-12 h-12 bg-primary flex items-center justify-center mb-6">
                        <Icon className="w-6 h-6 text-primary-foreground" />
                      </div>
                      <h3 className="text-2xl mb-4 text-foreground group-hover:text-primary transition-colors duration-200">
                        {feature.title}
                      </h3>
                      <p className="text-gray-400 leading-relaxed">{feature.description}</p>
                    </div>
                  </TiltCard>
                </StaggerItem>
              );
            })}
          </Stagger>
        </div>
      </section>

      {/* Motivation strip — typewriter quotes + living flame */}
      <section className="py-20 bg-card border-y border-border">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <BlurFade>
            <div className="flex items-center justify-center gap-3 mb-8">
              <StreakFlame value={21} size={44} />
              <h2 className="display-lg text-3xl md:text-4xl text-foreground">Stay Locked In</h2>
              <StreakFlame value={21} size={44} />
            </div>
            <div className="display-lg text-2xl md:text-4xl text-primary h-20 md:h-28 flex items-center justify-center">
              <Typewriter
                phrases={motivationQuotes}
                typingSpeed={48}
                deletingSpeed={20}
                pauseTime={2200}
                startDelay={500}
              />
            </div>
            <p className="text-gray-400 mt-8 text-lg max-w-2xl mx-auto">
              Every session compounds. Every rep counts. FIT-LEE keeps the fire burning so you never miss a day.
            </p>
          </BlurFade>
        </div>
      </section>

      {/* Vision */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <TextReveal
              as="h2"
              text="Our Vision"
              className="display-lg text-4xl md:text-6xl text-foreground mb-6"
            />
            <div className="max-w-4xl mx-auto">
              <BlurFade delay={0.15}>
                <p className="text-xl text-gray-300 mb-8 leading-relaxed">
                  FIT-LEE represents the future of fitness technology. We're building an open-source platform that
                  democratizes access to personalized fitness guidance while rewarding dedication through blockchain technology.
                </p>
              </BlurFade>
              <BlurFade delay={0.3}>
                <p className="text-lg text-gray-400 leading-relaxed">
                  Our AI-powered ecosystem learns from real fitness data to provide authentic, effective guidance.
                  Combined with our NFT reward system, we're creating a sustainable motivation framework that
                  turns fitness achievements into valuable digital assets.
                </p>
              </BlurFade>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto text-center px-4 sm:px-6 lg:px-8">
          <BlurFade>
            <h2 className="display-lg text-4xl md:text-6xl text-foreground mb-6">
              Ready to Transform Your Fitness Journey?
            </h2>
            <p className="text-xl text-gray-300 mb-8">
              Join the revolution and start earning NFT rewards for your dedication today.
            </p>
            <MagneticButton
              strength={18}
              className="inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold uppercase tracking-wider rounded hover:bg-primary-glow transition-colors duration-150 shadow-primary"
            >
              Get Started
              <ArrowRight className="w-5 h-5" />
            </MagneticButton>
          </BlurFade>
        </div>
      </section>
    </div>
  );
};

export default HomePage;

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Trophy, Calendar, Target, Flame, Crown, Gem, Shield, Medal, TrendingUp, Activity, Award, Star, Zap, Dumbbell } from 'lucide-react';
import { NumberTicker } from './ui/NumberTicker';
import { AnimatedCircularProgress } from './ui/AnimatedCircularProgress';
import { Stagger, StaggerItem } from './ui/Stagger';
import { BlurFade } from './ui/BlurFade';
import { HeartbeatLine } from './ui/HeartbeatLine';
import { PowerGauge } from './ui/PowerGauge';
import { StreakFlame } from './ui/StreakFlame';
import { LevelUpBurst } from './ui/LevelUpBurst';


interface UserData {
  level: number;
  xp: number;
  xpToNext: number;
  streak: number;
  totalWorkouts: number;
  powerLevel: number;
  rank: string;
  globalRank: number;
  weeklyXP: number;
  monthlyXP: number;
  perfectFormDays: number;
  prCount: number;
  totalNFTRewards: number;
  nfts: any[];
  achievements: any[];
}

interface DashboardProps {
  userData: UserData;
}

const Dashboard = ({ userData }: DashboardProps) => {
  // One-time level-up celebration when the dashboard loads
  const [celebrate, setCelebrate] = useState(0);
  useEffect(() => {
    const t = setTimeout(() => setCelebrate(1), 800);
    return () => clearTimeout(t);
  }, []);

  const getRarityClass = (rarity: string) => {
    switch (rarity) {
      case 'Mythical': return 'bg-elite-gold text-primary-foreground';
      case 'Legendary': return 'bg-primary text-primary-foreground';
      case 'Epic': return 'bg-accent text-primary-foreground';
      case 'Rare': return 'bg-muted text-foreground';
      default: return 'bg-muted text-foreground';
    }
  };

  const getNftIcon = (image: string) => {
    switch (image) {
      case '🏆': return <Trophy className="w-8 h-8" />;
      case '🔥': return <Flame className="w-8 h-8" />;
      case '💪': return <Dumbbell className="w-8 h-8" />;
      default: return <Gem className="w-8 h-8" />;
    }
  };

  const getAchievementIcon = (icon: string) => {
    switch (icon) {
      case '🎯': return <Target className="w-4 h-4" />;
      case '📅': return <Calendar className="w-4 h-4" />;
      case '✨': return <Star className="w-4 h-4" />;
      case '⚡': return <Zap className="w-4 h-4" />;
      default: return <Award className="w-4 h-4" />;
    }
  };

  // Mock data for charts
  const weeklyData = [
    { day: 'Mon', xp: 180, workouts: 1 },
    { day: 'Tue', xp: 320, workouts: 2 },
    { day: 'Wed', xp: 450, workouts: 3 },
    { day: 'Thu', xp: 280, workouts: 2 },
    { day: 'Fri', xp: 520, workouts: 3 },
    { day: 'Sat', xp: 380, workouts: 2 },
    { day: 'Sun', xp: 210, workouts: 1 }
  ];

  const monthlyData = [
    { month: 'Week 1', xp: 1200, nfts: 1 },
    { month: 'Week 2', xp: 1800, nfts: 2 },
    { month: 'Week 3', xp: 2200, nfts: 1 },
    { month: 'Week 4', xp: userData.monthlyXP, nfts: 3 }
  ];



  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-12">
        <BlurFade>
          <h1 className="display-lg text-6xl md:text-7xl text-foreground mb-4">
            Elite Dashboard
          </h1>
          <p className="text-xl text-muted-foreground">
            Track your progress and achievements
          </p>
          {/* Live heartbeat under the header — hover to speed it up */}
          <div className="max-w-xs mx-auto mt-6 opacity-80">
            <HeartbeatLine speed={1} color="#22C55E" height={44} />
          </div>
        </BlurFade>
        <div className="flex flex-wrap items-center justify-center gap-x-8 gap-y-3 mt-8">
          <div className="flex items-center space-x-2">
            <Crown className="w-5 h-5 text-elite-gold" />
            <span className="text-elite-gold font-semibold">{userData.rank}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-accent" />
            <span className="text-accent font-semibold">Global Rank #<NumberTicker value={userData.globalRank} /></span>
          </div>
          <div className="flex items-center space-x-2">
            <Gem className="w-5 h-5 text-secondary" />
            <span className="text-secondary font-semibold"><NumberTicker value={userData.totalNFTRewards} /> NFT Rewards</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Elite Progress */}
        <div className="lg:col-span-2 bg-card border border-border p-8">
          <h3 className="text-2xl mb-6 text-foreground flex items-center">
            <Activity className="w-6 h-6 mr-3 text-primary" />
            Elite Progress
          </h3>

          {/* Level Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <span className="relative text-foreground font-semibold text-lg">
                Level {userData.level}
                <LevelUpBurst trigger={celebrate} color="#FBBF24" className="left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2" />
              </span>
              <span className="text-muted-foreground">{userData.xp}/{userData.xp + userData.xpToNext} XP</span>
            </div>
            <div className="w-full bg-muted h-4 overflow-hidden">
              <motion.div
                className="bg-primary h-4"
                style={{ transformOrigin: 'left' }}
                initial={{ scaleX: 0 }}
                whileInView={{ scaleX: (userData.xp / (userData.xp + userData.xpToNext)) }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, ease: [0.23, 1, 0.32, 1] }}
              />
            </div>
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>Power Level: {userData.powerLevel}</span>
              <span>Next Level: {userData.xpToNext} XP</span>
            </div>
          </div>

          {/* Power metrics — gauge + rings (anime.js / magicui concepts) */}
          <div className="grid grid-cols-2 md:grid-cols-3 gap-6 mb-8 items-end">
            <PowerGauge
              value={userData.powerLevel}
              size={170}
              color="#F97316"
              trackColor="#374151"
              label="Power Level"
              sublabel={`${userData.rank}`}
              className="col-span-2 md:col-span-1"
            />
            <AnimatedCircularProgress
              value={userData.xp}
              max={userData.xp + userData.xpToNext}
              size={110}
              color="#22C55E"
              trackColor="#374151"
              label={`Level ${userData.level}`}
              sublabel={`${userData.xp}/${userData.xp + userData.xpToNext} XP`}
            />
            <AnimatedCircularProgress
              value={userData.streak}
              max={30}
              size={110}
              color="#FBBF24"
              trackColor="#374151"
              label="Streak Goal"
              sublabel={`${userData.streak} day streak`}
            />
          </div>

          {/* Progress Stats Grid */}
          <Stagger className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8" stagger={0.07}>
            <StaggerItem>
              <div className="bg-primary/10 border-2 border-primary/40 p-4 text-center">
                <div className="flex items-center justify-center gap-2 mb-2">
                  <StreakFlame value={userData.streak} size={26} />
                </div>
                <div className="text-2xl font-bold text-primary"><NumberTicker value={userData.streak} /></div>
                <div className="text-sm text-muted-foreground">Day Streak</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="bg-accent/10 border-2 border-accent/40 p-4 text-center">
                <Target className="w-8 h-8 text-accent mx-auto mb-2" />
                <div className="text-2xl font-bold text-accent"><NumberTicker value={userData.totalWorkouts} /></div>
                <div className="text-sm text-muted-foreground">Workouts</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="bg-secondary/10 border-2 border-secondary/40 p-4 text-center">
                <Medal className="w-8 h-8 text-secondary mx-auto mb-2" />
                <div className="text-2xl font-bold text-secondary"><NumberTicker value={userData.prCount} /></div>
                <div className="text-sm text-muted-foreground">Personal Records</div>
              </div>
            </StaggerItem>
            <StaggerItem>
              <div className="bg-elite-gold/10 border-2 border-elite-gold/40 p-4 text-center">
                <Shield className="w-8 h-8 text-elite-gold mx-auto mb-2" />
                <div className="text-2xl font-bold text-elite-gold"><NumberTicker value={userData.perfectFormDays} /></div>
                <div className="text-sm text-muted-foreground">Perfect Form</div>
              </div>
            </StaggerItem>
          </Stagger>

          {/* Weekly & Monthly Progress with Charts */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-background border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg text-foreground">Weekly Progress</h4>
                <TrendingUp className="w-5 h-5 text-accent" />
              </div>
              <div className="h-48 mb-4 flex items-end justify-between space-x-2">
                {weeklyData.map((day) => (
                  <div key={day.day} className="flex flex-col items-center flex-1">
                    <div className="text-xs text-muted-foreground mb-2">{day.day}</div>
                    <div className="w-full bg-muted relative" style={{ height: '120px' }}>
                      <motion.div
                        className="bg-primary w-full"
                        style={{ height: '120px', transformOrigin: 'bottom' }}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                      ></motion.div>
                    </div>
                    <div className="text-xs text-primary font-semibold mt-1">{day.xp}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total XP</span>
                  <span className="font-semibold text-accent">{userData.weeklyXP}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Workouts</span>
                  <span className="font-semibold text-primary">{Math.floor(userData.weeklyXP / 150)}</span>
                </div>
              </div>
            </div>

            <div className="bg-background border border-border p-6">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg text-foreground">Monthly Progress</h4>
                <Calendar className="w-5 h-5 text-secondary" />
              </div>
              <div className="h-48 mb-4 flex items-end justify-between space-x-2">
                {monthlyData.map((week) => (
                  <div key={week.month} className="flex flex-col items-center flex-1">
                    <div className="text-xs text-muted-foreground mb-2">{week.month}</div>
                    <div className="w-full bg-muted relative" style={{ height: '120px' }}>
                      <motion.div
                        className="bg-accent w-full"
                        style={{ height: '120px', transformOrigin: 'bottom' }}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true, margin: '-40px' }}
                        transition={{ duration: 0.5, ease: [0.23, 1, 0.32, 1] }}
                      ></motion.div>
                    </div>
                    <div className="text-xs text-accent font-semibold mt-1">{week.xp}</div>
                  </div>
                ))}
              </div>
              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Total XP</span>
                  <span className="font-semibold text-accent">{userData.monthlyXP}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">NFTs Earned</span>
                  <span className="font-semibold text-elite-gold">3</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Elite NFT Vault */}
        <div className="bg-card border border-border p-6">
          <h3 className="text-xl mb-6 text-foreground flex items-center">
            <Gem className="w-6 h-6 mr-3 text-elite-gold" />
            Elite NFT Vault
          </h3>

          <Stagger className="grid grid-cols-2 gap-3 mb-6" stagger={0.08}>
            {userData.nfts.map((nft) => (
              <StaggerItem key={nft.id}>
                <div className="relative group">
                  <div className={`w-full aspect-square ${getRarityClass(nft.rarity)} flex items-center justify-center hover:opacity-90 transition-opacity`}>
                    {getNftIcon(nft.image)}
                  </div>
                  <div className="absolute inset-0 bg-background/95 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-2">
                    <div className="text-xs font-bold text-foreground text-center mb-1">{nft.name}</div>
                    <div className="text-xs text-muted-foreground text-center mb-1">{nft.rarity}</div>
                    <div className="text-xs text-elite-gold text-center font-semibold">{nft.value}</div>
                  </div>
                </div>
              </StaggerItem>
            ))}
            <StaggerItem>
              <div className="w-full aspect-square border-2 border-dashed border-muted flex items-center justify-center text-muted-foreground hover:border-elite-gold transition-colors">
                <span className="text-3xl font-light">+</span>
              </div>
            </StaggerItem>
          </Stagger>

          <div className="text-center mb-6">
            <p className="text-sm text-muted-foreground mb-2">Total Portfolio Value</p>
            <p className="text-2xl font-bold text-elite-gold">5.8 ETH</p>
            <p className="text-lg font-semibold text-secondary mt-1">{userData.totalNFTRewards} Rewards Available</p>
          </div>

          {/* Achievements */}
          <div className="space-y-3">
            <h4 className="text-lg text-foreground">Recent Achievements</h4>
            <Stagger stagger={0.07}>
              {userData.achievements.map((achievement, index) => (
                <StaggerItem key={index}>
                  <div className={`p-3 border-2 ${achievement.unlocked ? 'bg-elite-gold/10 border-elite-gold/40' : 'bg-muted/20 border-border'}`}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-3">
                        <span className={`flex items-center justify-center w-7 h-7 rounded ${achievement.unlocked ? 'bg-elite-gold text-primary-foreground' : 'bg-muted text-muted-foreground'}`}>
                          {getAchievementIcon(achievement.icon)}
                        </span>
                        <span className={`font-medium ${achievement.unlocked ? 'text-elite-gold' : 'text-muted-foreground'}`}>
                          {achievement.name}
                        </span>
                      </div>
                      <div className={`text-sm font-semibold ${achievement.unlocked ? 'text-elite-gold' : 'text-muted-foreground'}`}>
                        {achievement.progress}%
                      </div>
                    </div>
                    <div className="mt-2 w-full bg-muted h-1.5 overflow-hidden">
                      <motion.div
                        className="h-1.5 bg-primary"
                        style={{ transformOrigin: 'left' }}
                        initial={{ scaleX: 0 }}
                        whileInView={{ scaleX: achievement.progress / 100 }}
                        viewport={{ once: true, margin: '-20px' }}
                        transition={{ duration: 0.5, delay: 0.1, ease: [0.23, 1, 0.32, 1] }}
                      />
                    </div>
                  </div>
                </StaggerItem>
              ))}
            </Stagger>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;

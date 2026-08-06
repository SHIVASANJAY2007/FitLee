import React from 'react';
import { Trophy, Calendar, Target, Award, Star, Flame, Crown, Gem, Shield, Medal, TrendingUp, Activity } from 'lucide-react';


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
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'Mythical': return 'from-purple-600 via-pink-500 to-yellow-400';
      case 'Legendary': return 'from-yellow-400 to-orange-500';
      case 'Epic': return 'from-purple-400 to-pink-500';
      case 'Rare': return 'from-blue-400 to-cyan-500';
      default: return 'from-gray-400 to-gray-500';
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
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="text-center mb-12">
        <h1 className="text-5xl font-bold mb-4 bg-gradient-hero bg-clip-text text-transparent">
          Elite Dashboard
        </h1>
        <p className="text-xl text-muted-foreground">
          Track your progress and achievements
        </p>
        <div className="flex items-center justify-center space-x-6 mt-6">
          <div className="flex items-center space-x-2">
            <Crown className="w-5 h-5 text-elite-gold" />
            <span className="text-elite-gold font-semibold">{userData.rank}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-accent" />
            <span className="text-accent font-semibold">Global Rank #{userData.globalRank}</span>
          </div>
          <div className="flex items-center space-x-2">
            <Gem className="w-5 h-5 text-secondary" />
            <span className="text-secondary font-semibold">{userData.totalNFTRewards} NFT Rewards</span>
          </div>
        </div>
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        {/* Elite Progress */}
        <div className="lg:col-span-2 bg-glass backdrop-blur-sm border border-glass rounded-2xl p-8 shadow-elite">
          <h3 className="text-2xl font-semibold mb-6 text-primary flex items-center">
            <Activity className="w-6 h-6 mr-3" />
            Elite Progress
          </h3>
          
          {/* Level Progress */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-foreground font-semibold text-lg">Level {userData.level}</span>
              <span className="text-muted-foreground">{userData.xp}/{userData.xp + userData.xpToNext} XP</span>
            </div>
            <div className="w-full bg-muted rounded-full h-4 overflow-hidden">
              <div 
                className="bg-gradient-primary h-4 rounded-full transition-all duration-1000 shadow-primary"
                style={{ width: `${(userData.xp / (userData.xp + userData.xpToNext)) * 100}%` }}
              ></div>
            </div>
            <div className="flex justify-between text-sm text-muted-foreground mt-2">
              <span>Power Level: {userData.powerLevel}</span>
              <span>Next Level: {userData.xpToNext} XP</span>
            </div>
          </div>

          {/* Progress Stats Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
            <div className="bg-gradient-to-br from-primary/20 to-primary-glow/20 rounded-xl p-4 text-center border border-primary/30">
              <Flame className="w-8 h-8 text-primary mx-auto mb-2" />
              <div className="text-2xl font-bold text-primary">{userData.streak}</div>
              <div className="text-sm text-muted-foreground">Day Streak</div>
            </div>
            <div className="bg-gradient-to-br from-accent/20 to-accent-glow/20 rounded-xl p-4 text-center border border-accent/30">
              <Target className="w-8 h-8 text-accent mx-auto mb-2" />
              <div className="text-2xl font-bold text-accent">{userData.totalWorkouts}</div>
              <div className="text-sm text-muted-foreground">Workouts</div>
            </div>
            <div className="bg-gradient-to-br from-secondary/20 to-secondary-glow/20 rounded-xl p-4 text-center border border-secondary/30">
              <Medal className="w-8 h-8 text-secondary mx-auto mb-2" />
              <div className="text-2xl font-bold text-secondary">{userData.prCount}</div>
              <div className="text-sm text-muted-foreground">Personal Records</div>
            </div>
            <div className="bg-gradient-to-br from-elite-gold/20 to-elite-gold-glow/20 rounded-xl p-4 text-center border border-elite-gold/30">
              <Shield className="w-8 h-8 text-elite-gold mx-auto mb-2" />
              <div className="text-2xl font-bold text-elite-gold">{userData.perfectFormDays}</div>
              <div className="text-sm text-muted-foreground">Perfect Form</div>
            </div>
          </div>

          {/* Weekly & Monthly Progress with Charts */}
          <div className="grid md:grid-cols-2 gap-6">
            <div className="bg-gradient-to-br from-card/50 to-muted/50 rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-foreground">Weekly Progress</h4>
                <TrendingUp className="w-5 h-5 text-accent" />
              </div>
              <div className="h-48 mb-4 flex items-end justify-between space-x-2">
                {weeklyData.map((day, index) => (
                  <div key={day.day} className="flex flex-col items-center flex-1">
                    <div className="text-xs text-muted-foreground mb-2">{day.day}</div>
                    <div className="w-full bg-muted rounded-t-sm relative" style={{ height: '120px' }}>
                      <div
                        className="bg-gradient-to-t from-primary to-primary-glow rounded-t-sm transition-all duration-1000"
                        style={{ height: `${(day.xp / 600) * 120}px` }}
                      ></div>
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
            
            <div className="bg-gradient-to-br from-card/50 to-muted/50 rounded-xl p-6 border border-border">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-foreground">Monthly Progress</h4>
                <Calendar className="w-5 h-5 text-secondary" />
              </div>
              <div className="h-48 mb-4 flex items-end justify-between space-x-2">
                {monthlyData.map((week, index) => (
                  <div key={week.month} className="flex flex-col items-center flex-1">
                    <div className="text-xs text-muted-foreground mb-2">{week.month}</div>
                    <div className="w-full bg-muted rounded-t-sm relative" style={{ height: '120px' }}>
                      <div
                        className="bg-gradient-to-t from-secondary to-secondary-glow rounded-t-sm transition-all duration-1000"
                        style={{ height: `${(week.xp / 2500) * 120}px` }}
                      ></div>
                    </div>
                    <div className="text-xs text-secondary font-semibold mt-1">{week.xp}</div>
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
        <div className="bg-glass backdrop-blur-sm border border-glass rounded-2xl p-6 shadow-elite">
          <h3 className="text-xl font-semibold mb-6 text-elite-gold flex items-center">
            <Gem className="w-6 h-6 mr-3" />
            Elite NFT Vault
          </h3>
          
          <div className="grid grid-cols-2 gap-3 mb-6">
            {userData.nfts.map((nft) => (
              <div key={nft.id} className="relative group">
                <div className={`w-full aspect-square bg-gradient-to-br ${getRarityColor(nft.rarity)} rounded-xl flex items-center justify-center text-3xl cursor-pointer hover:scale-105 transition-transform shadow-glow ${nft.animated ? 'animate-pulse' : ''}`}>
                  {nft.image}
                </div>
                <div className="absolute inset-0 bg-background/95 opacity-0 group-hover:opacity-100 transition-opacity rounded-xl flex flex-col items-center justify-center p-2">
                  <div className="text-xs font-bold text-foreground text-center mb-1">{nft.name}</div>
                  <div className="text-xs text-muted-foreground text-center mb-1">{nft.rarity}</div>
                  <div className="text-xs text-elite-gold text-center font-semibold">{nft.value}</div>
                </div>
              </div>
            ))}
            <div className="w-full aspect-square border-2 border-dashed border-muted rounded-xl flex items-center justify-center text-muted-foreground hover:border-elite-gold/50 transition-colors">
              <span className="text-3xl">+</span>
            </div>
          </div>
          
          <div className="text-center mb-6">
            <p className="text-sm text-muted-foreground mb-2">Total Portfolio Value</p>
            <p className="text-2xl font-bold text-elite-gold">5.8 ETH</p>
            <p className="text-lg font-semibold text-secondary mt-1">{userData.totalNFTRewards} Rewards Available</p>
          </div>

          {/* Achievements */}
          <div className="space-y-3">
            <h4 className="text-lg font-semibold text-foreground">Recent Achievements</h4>
            {userData.achievements.map((achievement, index) => (
              <div key={index} className={`flex items-center justify-between p-3 rounded-lg ${achievement.unlocked ? 'bg-elite-gold/20 border border-elite-gold/30' : 'bg-muted/20 border border-border'}`}>
                <div className="flex items-center space-x-3">
                  <span className="text-xl">{achievement.icon}</span>
                  <span className={`font-medium ${achievement.unlocked ? 'text-elite-gold' : 'text-muted-foreground'}`}>
                    {achievement.name}
                  </span>
                </div>
                <div className={`text-sm font-semibold ${achievement.unlocked ? 'text-elite-gold' : 'text-muted-foreground'}`}>
                  {achievement.progress}%
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
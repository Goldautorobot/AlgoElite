import React, { useState, useEffect } from 'react';
import { 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  Download, 
  CheckCircle2, 
  MessageSquare, 
  Copy, 
  Upload, 
  ChevronRight, 
  Star, 
  Clock, 
  PlayCircle,
  BarChart3,
  Crown,
  Waves,
  AlertTriangle,
  Users,
  ExternalLink
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BarChart, 
  Bar, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  LineChart,
  Line,
  AreaChart,
  Area
} from 'recharts';
import { cn } from './lib/utils';

// --- Types ---
interface Stat {
  label: string;
  value: string;
  suffix?: string;
}

interface EACardProps {
  id: string;
  name: string;
  tagline: string;
  price: number;
  stats: Stat[];
  features: string[];
  type: 'gold' | 'cyan';
  badge: string;
  risk: string;
  demoUrl: string;
}

// --- Data ---
const GOLD_CHART_DATA = [
  { name: 'Day 1', gain: 10 },
  { name: 'Day 2', gain: 12 },
  { name: 'Day 3', gain: 8 },
];

const FLUIDITY_CHART_DATA = [
  { name: 'Week 1', gain: 15 },
  { name: 'Week 2', gain: 25 },
  { name: 'Week 3', gain: 20 },
];

const REVIEWS = [
  { name: 'Ahmed Khan', loc: '🇵🇰 Lahore, Pakistan', text: 'Gold Monarch is absolutely insane. Made 9.8% on day one. Running it on a $500 demo and the results speak for themselves!', initials: 'AK', color: 'bg-gold' },
  { name: 'Sara Mirza', loc: '🇦🇪 Dubai, UAE', text: 'Fluidity is everything I needed — consistent, calm, profitable. 22% in my first week. The trailing stop saved me from a bad trade!', initials: 'SM', color: 'bg-cyan-500' },
  { name: 'Bilal Riaz', loc: '🇬🇧 London, UK', text: 'The bundle at $160 is the best deal in algorithmic trading. Both EAs are complementary — scalping profits and safe compounding.', initials: 'BR', color: 'bg-purple-500' },
];

// --- Components ---

const WhyChooseUs = () => {
  const points = [
    {
      title: "No Emotional Trading",
      desc: "Fear and greed destroy accounts. Our algorithms follow strict mathematical rules without hesitation.",
      icon: <Zap className="w-6 h-6 text-gold" />
    },
    {
      title: "24/5 Market Coverage",
      desc: "The market never sleeps, and neither do our EAs. Capture opportunities in London, NY, and Asian sessions.",
      icon: <Clock className="w-6 h-6 text-gold" />
    },
    {
      title: "Verified Strategies",
      desc: "Every EA is backtested on years of historical data and forward-tested on live accounts before release.",
      icon: <ShieldCheck className="w-6 h-6 text-gold" />
    }
  ];

  return (
    <section className="py-24 px-6 bg-navy">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 gap-16 items-center">
          <div>
            <span className="text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block">The Advantage</span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-8 leading-tight">
              Why Traders Are Switching to <span className="text-gold">AlgoElite</span>
            </h2>
            <p className="text-gray-400 mb-10 font-space text-lg">
              Manual trading is exhausting. 95% of traders fail because of emotions. Our systems remove the human element, giving you a professional edge.
            </p>
            <div className="space-y-8">
              {points.map((point, i) => (
                <div key={i} className="flex gap-6">
                  <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center shrink-0">
                    {point.icon}
                  </div>
                  <div>
                    <h4 className="text-lg font-bold text-white mb-2">{point.title}</h4>
                    <p className="text-gray-500 text-sm leading-relaxed">{point.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="absolute -inset-4 bg-gold/20 blur-3xl rounded-full opacity-30 animate-pulse" />
            <div className="relative bg-navy-accent border border-gold/20 rounded-[2.5rem] p-8 overflow-hidden shadow-2xl">
              <div className="flex items-center justify-between mb-8">
                <div className="flex items-center gap-3">
                  <div className="w-3 h-3 bg-red-500 rounded-full" />
                  <span className="text-xs font-bold uppercase tracking-widest text-gray-400">Live Terminal View</span>
                </div>
                <span className="text-[10px] font-mono text-gold">XAUUSD M5</span>
              </div>
              <div className="space-y-4">
                {[1, 2, 3, 4].map((_, i) => (
                  <div key={i} className="flex items-center justify-between bg-black/20 p-4 rounded-xl border border-white/5">
                    <div className="flex items-center gap-3">
                      <div className={cn("w-8 h-8 rounded-lg flex items-center justify-center font-bold text-xs", i % 2 === 0 ? "bg-green-500/20 text-green-500" : "bg-red-500/20 text-red-500")}>
                        {i % 2 === 0 ? "BUY" : "SELL"}
                      </div>
                      <div>
                        <div className="text-xs font-bold text-white">XAUUSD @ 204{i}.{i}5</div>
                        <div className="text-[10px] text-gray-500">0.10 Lots • TP Hit</div>
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs font-mono font-bold text-green-500">+$12{i}.50</div>
                      <div className="text-[10px] text-gray-500">2 mins ago</div>
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-8 pt-8 border-t border-white/5 flex justify-between items-center">
                <div className="text-gray-400 text-xs">Daily Profit: <span className="text-green-500 font-bold">+$482.20</span></div>
                <div className="text-gray-400 text-xs">Win Rate: <span className="text-gold font-bold">88%</span></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const ProofGallery = () => {
  const [activeTab, setActiveTab] = useState<'videos' | 'screenshots'>('videos');

  const screenshots = [
    { title: "Ahmed K. — Pakistan", gain: "+9.8% in 1 Day", icon: "📊" },
    { title: "Sara M. — UAE", gain: "+22% in 1 Week", icon: "💹" },
    { title: "Bilal R. — UK", gain: "+10.5% Day 2", icon: "📈" },
    { title: "Tariq H. — Saudi Arabia", gain: "+24.3% Weekly", icon: "🏆" },
    { title: "Omar F. — Canada", gain: "+10.1% in 24h", icon: "💰" },
    { title: "Zain A. — Germany", gain: "+20.7% in Week", icon: "🎯" }
  ];

  const videos = [
    { title: "Gold Monarch Live Scalping", desc: "Watch the EA execute 10 trades in 15 minutes during NY session.", duration: "4:20" },
    { title: "Fluidity NY Raja Setup", desc: "Complete walkthrough of the safe compounding strategy.", duration: "8:15" },
    { title: "Strategy Tester Proof", desc: "1-year backtest results for Gold Monarch (90% Win Rate).", duration: "5:45" }
  ];

  return (
    <section id="proof" className="py-24 px-6 bg-navy-light">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block">The Wall of Proof</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6">See It to <span className="text-gold">Believe It.</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-space">Real results from real accounts. No fake numbers, just pure algorithmic performance.</p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="bg-navy-accent p-1 rounded-2xl border border-white/5 flex">
            <button 
              onClick={() => setActiveTab('videos')}
              className={cn("px-8 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2", activeTab === 'videos' ? "bg-gold text-navy shadow-lg" : "text-gray-400 hover:text-white")}
            >
              <PlayCircle className="w-4 h-4" /> Live Videos
            </button>
            <button 
              onClick={() => setActiveTab('screenshots')}
              className={cn("px-8 py-3 rounded-xl text-sm font-bold transition-all flex items-center gap-2", activeTab === 'screenshots' ? "bg-gold text-navy shadow-lg" : "text-gray-400 hover:text-white")}
            >
              <Upload className="w-4 h-4" /> MT5 Screenshots
            </button>
          </div>
        </div>

        <AnimatePresence mode="wait">
          {activeTab === 'videos' ? (
            <motion.div 
              key="videos"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid md:grid-cols-3 gap-8"
            >
              {videos.map((video, i) => (
                <div key={i} className="bg-navy-accent rounded-3xl border border-white/5 overflow-hidden group cursor-pointer">
                  <div className="aspect-video bg-black/40 flex items-center justify-center relative">
                    <PlayCircle className="w-12 h-12 text-gold opacity-50 group-hover:opacity-100 transition-opacity" />
                    <span className="absolute bottom-3 right-3 bg-black/60 px-2 py-1 rounded text-[10px] font-mono text-white">{video.duration}</span>
                  </div>
                  <div className="p-6">
                    <h4 className="font-bold text-white mb-2">{video.title}</h4>
                    <p className="text-xs text-gray-500 leading-relaxed">{video.desc}</p>
                  </div>
                </div>
              ))}
            </motion.div>
          ) : (
            <motion.div 
              key="screenshots"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="grid grid-cols-2 md:grid-cols-3 gap-6"
            >
              {screenshots.map((shot, i) => (
                <div key={i} className="bg-navy-accent rounded-2xl border border-white/5 p-6 hover:border-gold/30 transition-all">
                  <div className="text-4xl mb-4">{shot.icon}</div>
                  <div className="text-xs font-bold text-white mb-1">{shot.title}</div>
                  <div className="text-lg font-mono font-bold text-green-500">{shot.gain}</div>
                  <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold mt-2">MT5 Screenshot</div>
                </div>
              ))}
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-16 bg-gold/5 border border-gold/20 rounded-3xl p-8 text-center">
          <h4 className="text-xl font-bold text-gold mb-4">Want to see more live proof?</h4>
          <p className="text-gray-400 mb-8 max-w-xl mx-auto text-sm">Join our WhatsApp channel where we post daily results, client screenshots, and live trading videos every single day.</p>
          <a 
            href="https://whatsapp.com/channel/0029VbAq1T6H5JM6rgiSME0e" 
            target="_blank" 
            className="inline-flex items-center gap-2 bg-gold text-navy px-8 py-3 rounded-xl font-bold hover:scale-105 transition-transform"
          >
            <MessageSquare className="w-5 h-5" /> Join WhatsApp Proof Channel
          </a>
        </div>
      </div>
    </section>
  );
};

const Navbar = () => {
  return (
    <nav className="fixed top-0 w-full z-50 bg-navy/95 backdrop-blur-md border-b border-gold/10 px-6 md:px-12 h-16 flex items-center justify-between">
      <div className="flex items-center gap-2">
        <Zap className="w-6 h-6 text-gold fill-gold" />
        <span className="font-display text-xl font-extrabold tracking-tight">
          Algo<span className="text-gold">Elite</span>
        </span>
      </div>
      <div className="hidden md:flex items-center gap-8">
        {['Our EAs', 'Proof', 'Results', 'Guide', 'Reviews'].map((item) => (
          <a key={item} href={`#${item.toLowerCase().replace(' ', '')}`} className="text-sm font-medium text-gray-400 hover:text-gold transition-colors">
            {item}
          </a>
        ))}
        <a href="#purchase" className="bg-gold text-navy px-5 py-2 rounded-lg font-bold text-sm hover:scale-105 transition-transform">
          Buy Now
        </a>
      </div>
    </nav>
  );
};

const Hero = () => {
  const [counts, setCounts] = useState({ trades: 0, daily: 0, weekly: 0 });

  useEffect(() => {
    const timer = setTimeout(() => {
      setCounts({ trades: 50, daily: 10, weekly: 25 });
    }, 500);
    return () => clearTimeout(timer);
  }, []);

  return (
    <section className="relative pt-32 pb-20 px-6 flex flex-col items-center text-center overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      
      <motion.div 
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="inline-flex items-center gap-2 bg-green-500/10 border border-green-500/30 px-4 py-1.5 rounded-full mb-8"
      >
        <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
        <span className="text-[10px] font-bold tracking-widest text-green-500 uppercase">Live Algo Systems — Running Now</span>
      </motion.div>

      <motion.h1 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="font-display text-5xl md:text-7xl font-extrabold leading-[1.1] mb-6 max-w-4xl"
      >
        Trade Smarter.<br />
        <span className="text-gold">Earn Automatically.</span>
      </motion.h1>

      <motion.p 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="text-gray-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed font-space"
      >
        Two powerful Expert Advisors for MetaTrader 5 — from aggressive scalping to steady weekly compounding. Let the algorithm work for you.
      </motion.p>

      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.3 }}
        className="flex flex-wrap justify-center gap-6 mb-12"
      >
        {[
          { label: 'Max Trades/Day', value: counts.trades },
          { label: 'Avg Daily Growth', value: counts.daily, suffix: '%' },
          { label: 'Weekly Growth', value: counts.weekly, suffix: '%' },
          { label: 'Platform', value: 'MT5' },
        ].map((stat, i) => (
          <div key={i} className="bg-navy-accent/50 border border-white/5 rounded-2xl p-6 min-w-[160px] backdrop-blur-sm">
            <span className="block text-3xl font-mono font-bold text-gold mb-1">
              {stat.value}{stat.suffix}
            </span>
            <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{stat.label}</span>
          </div>
        ))}
      </motion.div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="flex flex-wrap justify-center gap-4"
      >
        <a href="#eas" className="bg-gold text-navy px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:shadow-[0_0_30px_rgba(245,200,66,0.3)] transition-all hover:-translate-y-1">
          <TrendingUp className="w-5 h-5" />
          View Our EAs
        </a>
        <a href="#purchase" className="bg-transparent border-2 border-white/20 text-white px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:border-gold hover:text-gold transition-all">
          <ShieldCheck className="w-5 h-5" />
          Buy Now
        </a>
      </motion.div>
    </section>
  );
};

const EACard = ({ name, tagline, price, stats, features, type, badge, risk, demoUrl }: EACardProps) => {
  const isGold = type === 'gold';
  const accentColor = isGold ? 'text-gold' : 'text-cyan-400';
  const borderColor = isGold ? 'border-gold/20' : 'border-cyan-400/20';
  const bgAccent = isGold ? 'bg-gold/10' : 'bg-cyan-400/10';
  const btnColor = isGold ? 'bg-gold text-navy' : 'bg-cyan-400 text-navy';

  return (
    <motion.div 
      whileHover={{ y: -8 }}
      className={cn(
        "bg-navy-accent rounded-3xl border overflow-hidden flex flex-col h-full transition-shadow hover:shadow-2xl",
        borderColor,
        isGold ? "hover:shadow-gold/5" : "hover:shadow-cyan-400/5"
      )}
    >
      <div className="p-8 border-b border-white/5">
        <div className="flex flex-wrap gap-2 mb-4">
          <span className={cn("text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full", bgAccent, accentColor)}>
            {badge}
          </span>
          <span className="text-[10px] font-bold tracking-widest uppercase px-3 py-1 rounded-full bg-red-500/10 text-red-500">
            {risk}
          </span>
        </div>
        <h3 className={cn("text-3xl font-display font-extrabold mb-2", accentColor)}>{name}</h3>
        <p className="text-gray-400 text-sm font-space">{tagline}</p>
      </div>

      <div className="p-8 flex-grow">
        <div className="grid grid-cols-2 gap-3 mb-8">
          {stats.map((stat, i) => (
            <div key={i} className="bg-black/20 rounded-xl p-4 border-l-4 border-gold" style={{ borderLeftColor: isGold ? '#F5C842' : '#22d3ee' }}>
              <span className={cn("block text-xl font-mono font-bold", accentColor)}>{stat.value}{stat.suffix}</span>
              <span className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">{stat.label}</span>
            </div>
          ))}
        </div>

        <ul className="space-y-4 mb-8">
          {features.map((feature, i) => (
            <li key={i} className="flex items-start gap-3 text-sm text-gray-300">
              <CheckCircle2 className="w-5 h-5 text-green-500 shrink-0" />
              <span>{feature}</span>
            </li>
          ))}
        </ul>

        <div className="pt-8 border-t border-white/5 flex items-center justify-between mb-6">
          <div>
            <div className={cn("text-4xl font-mono font-bold", accentColor)}>${price}</div>
            <div className="text-[10px] uppercase tracking-widest text-gray-500 font-bold">One-Time • Lifetime</div>
          </div>
          <a href="#purchase" className={cn("px-6 py-3 rounded-xl font-bold flex items-center gap-2 transition-transform hover:scale-105", btnColor)}>
            Buy Now <ChevronRight className="w-4 h-4" />
          </a>
        </div>

        <div className="bg-black/30 rounded-2xl p-5 text-center border border-dashed border-white/10">
          <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-3">Test Before You Buy</p>
          <a 
            href={demoUrl} 
            download 
            className={cn("inline-flex items-center gap-2 text-sm font-bold px-4 py-2 rounded-lg border transition-colors", 
              isGold ? "border-gold/30 text-gold hover:bg-gold/10" : "border-cyan-400/30 text-cyan-400 hover:bg-cyan-400/10"
            )}
          >
            <Download className="w-4 h-4" /> Download Demo (.ex5)
          </a>
        </div>
      </div>
    </motion.div>
  );
};

const PerformanceSection = () => {
  return (
    <section id="results" className="py-24 px-6 bg-navy-light">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block">Verified Performance</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6">Real Results. <span className="text-gold">Real Numbers.</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-space">Live tracked data from both EAs — no cherry picking, no manipulation.</p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          <div className="bg-navy-accent p-8 rounded-3xl border border-gold/10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h4 className="text-gold font-bold text-lg">👑 Gold Monarch</h4>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Last 3 Days — Daily Gain</p>
              </div>
              <div className="text-right">
                <span className="text-green-500 font-mono font-bold text-xl">+30%</span>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Total Gain</p>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={GOLD_CHART_DATA}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1A2336', border: '1px solid rgba(245,200,66,0.2)', borderRadius: '12px' }}
                    itemStyle={{ color: '#F5C842' }}
                  />
                  <Bar dataKey="gain" fill="#F5C842" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          <div className="bg-navy-accent p-8 rounded-3xl border border-cyan-400/10">
            <div className="flex justify-between items-start mb-8">
              <div>
                <h4 className="text-cyan-400 font-bold text-lg">🌊 Fluidity NY Raja</h4>
                <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Last 3 Weeks — Weekly Gain</p>
              </div>
              <div className="text-right">
                <span className="text-green-500 font-mono font-bold text-xl">+60%</span>
                <p className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Total Gain</p>
              </div>
            </div>
            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={FLUIDITY_CHART_DATA}>
                  <defs>
                    <linearGradient id="colorGain" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#22d3ee" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#22d3ee" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="#ffffff05" vertical={false} />
                  <XAxis dataKey="name" stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} />
                  <YAxis stroke="#6b7280" fontSize={12} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}%`} />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#1A2336', border: '1px solid rgba(34,211,238,0.2)', borderRadius: '12px' }}
                    itemStyle={{ color: '#22d3ee' }}
                  />
                  <Area type="monotone" dataKey="gain" stroke="#22d3ee" strokeWidth={3} fillOpacity={1} fill="url(#colorGain)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

const GuideSection = () => {
  const [activeTab, setActiveTab] = useState(0);
  
  const guides = [
    {
      title: 'Attach EA to MT5',
      icon: <ExternalLink className="w-6 h-6" />,
      steps: [
        'Download your .ex5 file from email',
        'Open MT5 → File → Open Data Folder',
        'Paste file into MQL5 → Experts folder',
        'Restart MT5 — EA appears in Navigator',
        'Drag EA onto chart of XAUUSD',
        'Enable "Allow Algo Trading" → Click OK ✅'
      ]
    },
    {
      title: 'Backtest the EA',
      icon: <BarChart3 className="w-6 h-6" />,
      steps: [
        'Open MT5 → View → Strategy Tester',
        'Select your EA from the dropdown list',
        'Choose pair (XAUUSD) and timeframe',
        'Set your preferred date range',
        'Select "Every tick (real ticks)"',
        'Hit Start — review the results 📊'
      ]
    },
    {
      title: 'Share Proof',
      icon: <MessageSquare className="w-6 h-6" />,
      steps: [
        'Take screenshot of your MT5 result',
        'Open WhatsApp → our number below',
        'Send screenshot as image attachment',
        'Add note: your name + EA purchased',
        'We confirm and send your license ✅',
        'Check email — EA file delivered in 1–2hr'
      ]
    }
  ];

  return (
    <section id="guide" className="py-24 px-6">
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-16">
          <span className="text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block">Step-by-Step Guide</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6">How to Get <span className="text-gold">Started</span></h2>
          <p className="text-gray-400 max-w-2xl mx-auto font-space">Everything you need to know — how to attach the EA, run a backtest, and share screenshots.</p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {guides.map((guide, i) => (
            <motion.div 
              key={i}
              whileHover={{ y: -5 }}
              className="bg-navy-accent p-8 rounded-3xl border border-white/5 hover:border-gold/30 transition-all"
            >
              <div className="w-12 h-12 bg-gold/10 rounded-2xl flex items-center justify-center text-gold mb-6">
                {guide.icon}
              </div>
              <h4 className="text-xl font-bold mb-6 text-gold">{guide.title}</h4>
              <ul className="space-y-4">
                {guide.steps.map((step, j) => (
                  <li key={j} className="flex gap-3 text-sm text-gray-400">
                    <span className="flex-shrink-0 w-6 h-6 bg-gold/10 text-gold rounded-full flex items-center justify-center text-[10px] font-bold">
                      {j + 1}
                    </span>
                    <span className="leading-relaxed">{step}</span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const PurchaseForm = () => {
  const [formData, setFormData] = useState({
    package: 'bundle',
    name: '',
    email: '',
    whatsapp: ''
  });
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText('TFQfhTRs8gcHLhyCR4v36BR7dqU3hgjPqp');
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="purchase" className="py-24 px-6 bg-navy-light relative overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full opacity-5 pointer-events-none">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gold rounded-full blur-[120px]" />
      </div>

      <div className="max-w-4xl mx-auto relative z-10">
        <div className="text-center mb-16">
          <span className="text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block">Order Now</span>
          <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6">Simple <span className="text-gold">Purchase</span></h2>
          <p className="text-gray-400 max-w-xl mx-auto font-space">5 easy steps. Payment via USDT TRC20. EA delivered within 1–2 hours to your email.</p>
        </div>

        <div className="bg-navy-accent rounded-[2rem] border border-gold/20 p-8 md:p-12 shadow-2xl">
          <div className="grid md:grid-cols-2 gap-12">
            <div>
              <h3 className="text-2xl font-bold text-gold mb-8">📋 Order Form</h3>
              <div className="space-y-6">
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">Select Package</label>
                  <select 
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold outline-none transition-colors"
                    value={formData.package}
                    onChange={(e) => setFormData({...formData, package: e.target.value})}
                  >
                    <option value="monarch">👑 Gold Monarch — $50</option>
                    <option value="fluidity">🌊 Fluidity NY Raja — $150</option>
                    <option value="bundle">🎁 Bundle (Both EAs) — $160</option>
                  </select>
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">Full Name</label>
                  <input 
                    type="text" 
                    placeholder="Your full name"
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold outline-none transition-colors"
                    value={formData.name}
                    onChange={(e) => setFormData({...formData, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">Email Address</label>
                  <input 
                    type="email" 
                    placeholder="your@email.com"
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold outline-none transition-colors"
                    value={formData.email}
                    onChange={(e) => setFormData({...formData, email: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-2">WhatsApp Number</label>
                  <input 
                    type="tel" 
                    placeholder="+92 xxx xxxxxxx"
                    className="w-full bg-black/30 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-gold outline-none transition-colors"
                    value={formData.whatsapp}
                    onChange={(e) => setFormData({...formData, whatsapp: e.target.value})}
                  />
                </div>
              </div>
            </div>

            <div className="flex flex-col">
              <h3 className="text-2xl font-bold text-gold mb-8">💳 Payment</h3>
              <div className="bg-black/30 rounded-2xl p-6 border border-gold/20 mb-8">
                <p className="text-[10px] uppercase tracking-widest text-gray-500 font-bold mb-4">Send USDT TRC20</p>
                <div className="font-mono text-xs text-gold break-all mb-4 bg-navy p-3 rounded-lg border border-white/5">
                  TFQfhTRs8gcHLhyCR4v36BR7dqU3hgjPqp
                </div>
                <button 
                  onClick={handleCopy}
                  className="w-full flex items-center justify-center gap-2 py-2 rounded-lg bg-gold/10 text-gold border border-gold/30 hover:bg-gold/20 transition-colors text-sm font-bold"
                >
                  {copied ? <CheckCircle2 className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
                  {copied ? 'Copied!' : 'Copy Address'}
                </button>
                <p className="text-[10px] text-gray-500 mt-4 italic">⚠️ TRC20 network only. Send exact USDT amount.</p>
              </div>

              <div className="border-2 border-dashed border-gold/20 rounded-2xl p-8 text-center mb-8 hover:bg-gold/5 transition-colors cursor-pointer">
                <Upload className="w-8 h-8 text-gold mx-auto mb-3" />
                <p className="text-sm text-gray-400">Upload Payment Screenshot</p>
                <p className="text-[10px] text-gray-600 mt-1">JPG, PNG accepted</p>
              </div>

              <button className="w-full bg-gold text-navy py-4 rounded-xl font-extrabold text-lg hover:shadow-[0_0_30px_rgba(245,200,66,0.3)] transition-all">
                Submit My Order
              </button>
            </div>
          </div>
          
          <div className="mt-12 pt-8 border-t border-white/5 text-center">
            <a 
              href="https://wa.me/923324151037" 
              target="_blank" 
              className="inline-flex items-center gap-3 text-[#25D366] font-bold hover:scale-105 transition-transform"
            >
              <MessageSquare className="w-6 h-6 fill-[#25D366] text-navy" />
              Or Send Screenshot on WhatsApp: +92 332 4151037
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

const Footer = () => {
  return (
    <footer className="py-20 px-6 border-t border-white/5 bg-black/50">
      <div className="max-w-6xl mx-auto text-center">
        <div className="flex items-center justify-center gap-2 mb-8">
          <Zap className="w-8 h-8 text-gold fill-gold" />
          <span className="font-display text-2xl font-extrabold tracking-tight">
            Algo<span className="text-gold">Elite</span>
          </span>
        </div>
        <p className="text-gray-400 mb-4 font-space">Gold Monarch EA | Fluidity NY Raja EA | MetaTrader 5 Expert Advisors</p>
        <p className="text-sm text-gray-500 mb-12">WhatsApp: <span className="text-gold">+92 332 4151037</span></p>
        
        <div className="max-w-3xl mx-auto p-6 bg-red-500/5 border border-red-500/20 rounded-2xl">
          <p className="text-[10px] text-red-500/60 leading-relaxed uppercase tracking-widest font-bold">
            ⚠️ RISK DISCLAIMER: Trading foreign exchange, metals and financial instruments carries substantial risk and is not suitable for all investors. Past performance does not guarantee future results. Only invest what you can afford to lose. AlgoElite EAs are tools, not guarantees of profit. Please consult a financial advisor before investing.
          </p>
        </div>
        
        <p className="mt-12 text-[10px] text-gray-600 uppercase tracking-widest font-bold">
          © {new Date().getFullYear()} AlgoElite Trading. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
};

export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      
      {/* Ticker */}
      <div className="bg-navy-light border-y border-gold/10 py-3 overflow-hidden">
        <div className="flex gap-12 animate-infinite-scroll whitespace-nowrap">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex gap-12 items-center">
              <span className="flex items-center gap-2 text-xs font-bold"><span className="text-gray-500">XAUUSD</span> <span className="text-green-500">+1.24%</span></span>
              <span className="flex items-center gap-2 text-xs font-bold"><span className="text-gray-500">Gold Monarch</span> <span className="text-green-500">+10.2% Today</span></span>
              <span className="flex items-center gap-2 text-xs font-bold"><span className="text-gray-500">EURUSD</span> <span className="text-green-500">+0.42%</span></span>
              <span className="flex items-center gap-2 text-xs font-bold"><span className="text-gray-500">Fluidity NY Raja</span> <span className="text-green-500">+20% This Week</span></span>
              <span className="flex items-center gap-2 text-xs font-bold"><span className="text-gray-500">GBPJPY</span> <span className="text-green-500">+0.78%</span></span>
            </div>
          ))}
        </div>
      </div>

      <WhyChooseUs />

      {/* EAs Section */}
      <section id="oureas" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block">Expert Advisors</span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6">Two Systems. <span className="text-gold">One Edge.</span></h2>
            <p className="text-gray-400 max-w-2xl mx-auto font-space">Choose your style — aggressive high-frequency scalping or safe steady compounding. Both plug-and-play on MetaTrader 5.</p>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <EACard 
              id="monarch"
              name="👑 Gold Monarch"
              tagline="The king of scalping — aggressive, fast, fearless"
              price={50}
              badge="EA #1"
              risk="⚡ High Frequency"
              type="gold"
              demoUrl="/demos/gold_monarch_demo.ex5"
              stats={[
                { label: 'Daily Growth', value: '10', suffix: '%' },
                { label: 'Trades/Day', value: '40–50' },
                { label: 'Strategy', value: 'Scalping' },
                { label: 'Market', value: 'Gold/FX' },
              ]}
              features={[
                'Ultra-fast scalping algorithm',
                '40–50 precision trades per day',
                '~10% average daily growth potential',
                'Gold (XAUUSD) & Forex compatible',
                'MetaTrader 5 — plug & play',
                'Lifetime license, no monthly fee'
              ]}
            />
            <EACard 
              id="fluidity"
              name="🌊 Fluidity NY Raja"
              tagline="Precision, patience, profit — the smart compound machine"
              price={150}
              badge="EA #2"
              risk="✅ Safe Trading"
              type="cyan"
              demoUrl="/demos/fluidity_demo.ex5"
              stats={[
                { label: 'Weekly Growth', value: '20–25', suffix: '%' },
                { label: 'Trades/Day', value: '4–7' },
                { label: 'System', value: 'SL/TP Trailing' },
                { label: 'Risk Profile', value: 'Safe' },
              ]}
              features={[
                '20–25% consistent weekly growth',
                'Only 4–7 high-quality trades/day',
                'Proper Stop Loss & Take Profit',
                'Dynamic trailing stop system',
                'Capital protection focused',
                'Best for account compounding'
              ]}
            />
          </div>
        </div>
      </section>

      {/* Quote Strip */}
      <div className="py-16 px-6 bg-gradient-to-r from-gold/5 to-cyan-400/5 border-y border-gold/10 text-center">
        <h3 className="text-2xl md:text-4xl font-display font-extrabold mb-4">
          "In trading, <span className="text-gold">consistency beats luck</span> every single time."
        </h3>
        <p className="text-gray-500 text-sm uppercase tracking-widest font-bold">— AlgoElite Trading Principle</p>
      </div>

      <ProofGallery />

      <PerformanceSection />
      
      {/* Reviews Section */}
      <section id="reviews" className="py-24 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <span className="text-gold text-[10px] font-bold tracking-[0.3em] uppercase mb-4 block">Client Reviews</span>
            <h2 className="text-4xl md:text-5xl font-display font-extrabold mb-6">What Our <span className="text-gold">Traders Say</span></h2>
          </div>
          <div className="grid md:grid-cols-3 gap-6">
            {REVIEWS.map((review, i) => (
              <motion.div 
                key={i}
                whileHover={{ y: -5 }}
                className="bg-navy-accent p-8 rounded-3xl border border-white/5 hover:border-gold/20 transition-all"
              >
                <div className="flex gap-1 mb-4">
                  {[...Array(5)].map((_, j) => <Star key={j} className="w-4 h-4 fill-gold text-gold" />)}
                </div>
                <p className="text-gray-400 text-sm italic leading-relaxed mb-8">"{review.text}"</p>
                <div className="flex items-center gap-4">
                  <div className={cn("w-10 h-10 rounded-full flex items-center justify-center text-navy font-bold", review.color)}>
                    {review.initials}
                  </div>
                  <div>
                    <div className="text-sm font-bold">{review.name}</div>
                    <div className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">{review.loc}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <GuideSection />
      <PurchaseForm />

      {/* Community Section */}
      <section className="py-24 px-6 text-center">
        <div className="max-w-2xl mx-auto bg-green-500/5 border border-green-500/20 rounded-[2.5rem] p-12">
          <MessageSquare className="w-16 h-16 text-[#25D366] mx-auto mb-6 fill-[#25D366]/20" />
          <h2 className="text-3xl font-display font-extrabold mb-4">Our <span className="text-[#25D366]">Community</span></h2>
          <p className="text-gray-400 mb-8 font-space">Daily trade signals, EA updates, live results, and a community of profitable traders. Join free — stay ahead.</p>
          <a 
            href="https://whatsapp.com/channel/0029VbAq1T6H5JM6rgiSME0e" 
            target="_blank" 
            className="inline-flex items-center gap-3 bg-[#25D366] text-white px-10 py-4 rounded-full font-bold text-lg hover:shadow-[0_0_30px_rgba(37,211,102,0.3)] transition-all hover:-translate-y-1"
          >
            Join WhatsApp Channel
          </a>
        </div>
      </section>

      <Footer />

      {/* Floating Offer Strip */}
      <AnimatePresence>
        <motion.div 
          initial={{ y: 100 }}
          animate={{ y: 0 }}
          className="fixed bottom-0 left-0 w-full bg-navy-light border-t border-gold py-3 px-6 z-[60] flex flex-wrap items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <span className="text-xl">🔥</span>
            <div className="flex items-center gap-2 text-sm font-bold">
              <span className="text-gray-400">Limited Bundle Offer:</span>
              <span className="text-gray-600 line-through">$200</span>
              <span className="text-gold">$160 Only</span>
              <span className="hidden md:inline text-gray-500 text-[10px] uppercase tracking-widest ml-2">Get Both EAs!</span>
            </div>
          </div>
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2 text-red-500 font-mono text-sm font-bold">
              <Clock className="w-4 h-4" />
              <span>14:59</span>
            </div>
            <a href="#purchase" className="bg-gold text-navy px-6 py-2 rounded-lg font-bold text-sm">
              Grab Deal
            </a>
          </div>
        </motion.div>
      </AnimatePresence>
    </div>
  );
}

/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Home as HomeIcon, 
  BarChart3, 
  Compass, 
  Music2, 
  ShoppingBag, 
  Search, 
  Play, 
  Pause, 
  SkipForward, 
  Volume2, 
  Menu, 
  X,
  Plus
} from 'lucide-react';

// Types
type Page = 'home' | 'chart' | 'explore' | 'studio' | 'store';

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(false);
  const [currentTrack, setCurrentTrack] = useState<{title: string, artist: string} | null>({
    title: "Celestial Resonance",
    artist: "Dharma Pulse"
  });

  // Scroll to top on page change
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [currentPage]);

  const navItems = [
    { id: 'home', label: 'Home', icon: HomeIcon },
    { id: 'chart', label: 'Chart', icon: BarChart3 },
    { id: 'explore', label: 'Explore', icon: Compass },
    { id: 'studio', label: 'Custom Studio', icon: Music2 },
    { id: 'store', label: 'Store', icon: ShoppingBag },
  ];

  return (
    <div className="min-h-screen flex flex-col selection:bg-brand-accent/30">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 h-[70px] bg-brand-charcoal/80 backdrop-blur-md border-b border-white/5 flex items-center justify-between px-10">
        <div className="flex items-center gap-12">
          <div 
            className="text-xl font-display font-light tracking-[0.3em] cursor-pointer group uppercase text-brand-ink/90 hover:text-brand-accent transition-colors duration-500"
            onClick={() => setCurrentPage('home')}
          >
            SUTRA
          </div>
          
          <div className="hidden lg:flex items-center gap-8">
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => setCurrentPage(item.id as Page)}
                className={`text-[9px] uppercase tracking-[0.3em] font-bold transition-all duration-700 ${
                  currentPage === item.id 
                    ? 'text-brand-accent' 
                    : 'text-brand-ink/40 hover:text-brand-ink'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center gap-8 text-brand-ink/50">
          <button className="text-[10px] uppercase tracking-[0.2em] font-bold hover:text-brand-ink transition-colors duration-500">
            SEARCH
          </button>
          <button className="text-[10px] uppercase tracking-[0.2em] font-bold hover:text-brand-ink transition-colors duration-500 relative">
            CART (0)
          </button>
          <button 
            className="lg:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 z-40 bg-brand-charcoal pt-24 px-6 flex flex-col gap-8 lg:hidden"
          >
            {navItems.map(item => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentPage(item.id as Page);
                  setIsMenuOpen(false);
                }}
                className={`text-3xl font-display text-left ${
                  currentPage === item.id ? 'text-brand-accent' : 'text-white/60'
                }`}
              >
                {item.label}
              </button>
            ))}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content */}
      <main className="flex-grow pt-[70px] pb-24">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
            className="h-full"
          >
            {currentPage === 'home' && <HomeView onNavigate={setCurrentPage} isPlaying={isPlaying} />}
            {currentPage === 'chart' && <ChartView />}
            {currentPage === 'explore' && <ExploreView />}
            {currentPage === 'studio' && <StudioView />}
            {currentPage === 'store' && <StoreView />}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="bg-brand-surface border-t border-black/5 py-12 px-6 md:px-12 mt-auto">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12">
          <div className="col-span-1 md:col-span-2">
            <h3 className="text-sm font-bold uppercase tracking-[0.3em] text-brand-accent mb-6">Nirvana Pulse</h3>
            <p className="text-brand-ink/40 max-w-sm text-sm font-light leading-relaxed">
              A curated sound exploration platform bridging ancient mindfulness with contemporary audio aesthetics. 
              Discover, archive, and create resonance.
            </p>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-ink/30 mb-4">Navigation</h4>
            <div className="flex flex-col gap-2">
              {navItems.map(item => (
                <button key={item.id} onClick={() => setCurrentPage(item.id as Page)} className="text-sm text-brand-ink/60 hover:text-brand-accent transition-colors text-left font-light underline-offset-4 hover:underline">
                  {item.label}
                </button>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] font-bold text-brand-ink/30 mb-4">Connect</h4>
            <div className="flex flex-col gap-2">
              <a href="#" className="text-sm text-brand-ink/60 hover:text-brand-accent transition-colors font-light">Instagram</a>
              <a href="#" className="text-sm text-brand-ink/60 hover:text-brand-accent transition-colors font-light">Soundcloud</a>
              <a href="#" className="text-sm text-brand-ink/60 hover:text-brand-accent transition-colors font-light">Contact</a>
            </div>
          </div>
        </div>
        <div className="max-w-7xl mx-auto mt-12 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] uppercase tracking-widest text-brand-ink/20 font-medium">© 2026 NIRVANA PULSE RECORDS</p>
          <p className="text-[10px] uppercase tracking-widest text-brand-ink/20 font-medium">FOR THE PURSUIT OF SOUND MINDFULNESS</p>
        </div>
      </footer>

      {/* Persistent Player */}
      <div className="fixed bottom-0 left-0 right-0 z-50">
        <div className="bg-brand-charcoal/95 backdrop-blur-xl border-t border-white/5 h-24 px-10 flex items-center justify-between shadow-3xl relative overflow-hidden">
          {/* Subtle Progress Background */}
          <div className="absolute bottom-0 left-0 h-[2px] bg-brand-accent/10 w-full">
             <div className="h-full bg-brand-accent w-[35%] transition-all duration-1000 shadow-[0_0_15px_rgba(139,92,246,0.6)]" />
          </div>

          <div className="flex items-center gap-10 w-[350px]">
             <div className="w-12 h-12 bg-white/5 border border-white/5 flex items-center justify-center relative group cursor-pointer overflow-hidden">
                <img src="https://picsum.photos/seed/cover/100/100" className="w-full h-full object-cover opacity-60 grayscale group-hover:opacity-100 transition-opacity" />
                <div className="absolute inset-0 flex items-center justify-center">
                   <Play size={14} className="text-brand-ink/40" />
                </div>
             </div>
             <div className="flex flex-col min-w-0">
                <div className="flex items-center gap-2 mb-1">
                   <span className="text-[8px] font-mono text-brand-accent opacity-60">TRACK_ID</span>
                   <span className="text-[11px] font-bold tracking-tight truncate text-brand-ink uppercase">{currentTrack?.title}</span>
                </div>
                <div className="flex items-center gap-4">
                   <span className="text-[9px] text-brand-muted uppercase tracking-[0.2em] truncate font-mono">{currentTrack?.artist}</span>
                   <div className="flex gap-0.5 items-end h-3">
                      {[...Array(6)].map((_, i) => (
                          <motion.div 
                            key={i}
                            animate={isPlaying ? { height: [2, 10, 4, 12, 2] } : { height: 2 }}
                            transition={{ duration: 1 + Math.random(), repeat: Infinity, delay: i * 0.1 }}
                            className="w-px bg-brand-accent/30"
                          />
                      ))}
                   </div>
                </div>
             </div>
          </div>

          <div className="hidden lg:flex items-center gap-12 flex-1 justify-center max-w-xl">
             <span className="text-[10px] font-mono text-brand-ink/20">00:43:21</span>
             <div className="flex-grow h-px bg-white/5 relative group cursor-pointer">
                <div className="absolute left-0 top-0 h-full bg-brand-accent/30 w-[35%]" />
                <div className="absolute left-[35%] top-1/2 -translate-y-1/2 w-4 h-[1px] bg-brand-accent" />
             </div>
             <span className="text-[10px] font-mono text-brand-ink/20">01:12:45</span>
          </div>

          <div className="flex items-center gap-12 w-[350px] justify-end">
             <div className="hidden xl:flex flex-col items-end gap-1">
                <span className="text-[9px] tracking-[0.4em] font-bold text-brand-accent/60 uppercase font-mono">ENCODER_STABLE</span>
                <span className="text-[8px] text-brand-ink/20 font-mono tracking-widest text-brand-signal/50">32-BIT // 192KHZ</span>
             </div>
             <div className="flex items-center gap-10">
               <button 
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center text-brand-ink/60 hover:text-brand-ink hover:border-brand-accent/30 transition-all duration-500"
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
              </button>
              <button className="text-brand-ink/30 hover:text-brand-ink transition-colors duration-500">
                <Menu size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --- Views Components ---

function HomeView({ onNavigate, isPlaying }: { onNavigate: (p: Page) => void, isPlaying: boolean }) {
  return (
    <div className="flex flex-col bg-brand-charcoal min-h-screen pt-[70px] pb-32 px-6 md:px-10 lg:px-16 gap-6 max-w-[1700px] mx-auto overflow-x-hidden">
      {/* Top Hero Row */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mt-6">
        {/* Main Hero Card */}
        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-8 bg-brand-surface rounded-[40px] p-12 md:p-20 relative overflow-hidden premium-gradient border border-white/5 flex flex-col justify-between min-h-[500px] lg:min-h-[700px]"
        >
          {/* Subtle Glow */}
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-brand-accent/5 blur-[120px] rounded-full pointer-events-none" />
          
          <div className="relative z-10">
            <div className="flex items-center gap-6 mb-16">
               <span className="section-tag">2026 / TREND REPORT / VOL. 01</span>
               <div className="h-px w-24 bg-brand-accent/30" />
            </div>
            <h1 className="text-[80px] md:text-[120px] xl:text-[160px] font-display font-extralight leading-[0.78] tracking-[-0.06em] mb-16 relative text-brand-ink">
              <span className="block italic font-light opacity-10 text-[0.45em] mb-4 text-brand-accent">the</span>
              RESONANCE<br/>
              <span className="text-brand-accent font-light drop-shadow-[0_0_15px_rgba(139,92,246,0.2)]">OF VOID.</span>
            </h1>
          </div>

          <div className="relative z-10 flex flex-col md:flex-row gap-20 items-end justify-between border-t border-white/5 pt-12">
            <p className="text-xl text-brand-muted max-w-sm leading-[1.5] font-light">
              A comprehensive study on frequency distinctiveness in the age of post-meditation. Mapping the architecture of ancient soundscapes.
            </p>
            <div className="flex gap-8 items-center bg-black/20 backdrop-blur-md rounded-full px-8 py-4 border border-white/5">
               <div className="flex flex-col items-center">
                  <span className="text-[9px] uppercase tracking-widest text-brand-accent font-bold mb-1">Status</span>
                  <div className="flex items-center gap-2">
                     <div className="w-2 h-2 rounded-full bg-brand-signal animate-pulse shadow-[0_0_8px_rgba(251,146,60,0.8)]" />
                     <span className="text-[10px] font-mono font-bold tracking-widest text-brand-signal">LIVE</span>
                  </div>
               </div>
               <div className="w-px h-8 bg-white/10" />
               <button 
                onClick={() => onNavigate('explore')}
                className="text-[10px] font-bold tracking-[0.4em] uppercase text-brand-ink/60 hover:text-brand-accent transition-colors duration-500"
              >
                Enter Archive
              </button>
            </div>
          </div>
        </motion.section>

        {/* Side Visual Card */}
        <motion.section 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 1.2, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 bg-brand-surface rounded-[40px] border border-white/5 relative group cursor-pointer overflow-hidden flex flex-col group"
        >
          <div className="absolute inset-0 z-0">
             <img src="https://picsum.photos/seed/monk/1200/1800" className="w-full h-full object-cover grayscale opacity-20 brightness-150 group-hover:scale-105 transition-transform duration-[3000ms] group-hover:opacity-40" />
          </div>
          <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-brand-accent/10 z-1" />
          
          <div className="relative z-10 p-12 flex flex-col justify-between h-full">
             <div className="flex justify-between items-start">
                 <span className="text-[10px] font-mono text-brand-accent font-bold border border-brand-accent/20 px-3 py-1 rounded-full bg-brand-accent/5">VOL_A.01</span>
                 <Plus size={24} className="text-brand-ink/20 group-hover:text-brand-accent transition-colors duration-700" />
             </div>
             <div>
                <h2 className="text-5xl font-display font-extralight mb-6 text-brand-ink uppercase leading-none tracking-tight group-hover:italic transition-all duration-1000">Sacred <br/> Architecture</h2>
                <div className="flex gap-1 mb-8">
                   {[...Array(5)].map((_, i) => (
                      <div key={i} className="w-8 h-1 rounded-full bg-brand-accent/10 overflow-hidden">
                         <motion.div 
                           animate={{ x: isPlaying ? ['-100%', '100%'] : '0%' }}
                           transition={{ duration: 2, repeat: Infinity, delay: i * 0.2 }}
                           className="h-full w-full bg-brand-accent"
                         />
                      </div>
                   ))}
                </div>
                <button className="w-full py-5 rounded-3xl bg-white/5 border border-white/10 text-[10px] uppercase font-bold tracking-[0.4em] text-brand-ink/40 group-hover:bg-brand-accent group-hover:text-white group-hover:border-transparent transition-all duration-700">
                   View Analysis
                </button>
             </div>
          </div>
        </motion.section>
      </div>

      {/* Middle Row - Bento Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <motion.div 
          whileHover={{ y: -5 }}
          onClick={() => onNavigate('studio')}
          className="bg-brand-surface rounded-[40px] p-10 border border-white/5 cursor-pointer relative group overflow-hidden"
        >
           <div className="absolute top-[-20%] right-[-20%] w-40 h-40 bg-brand-signal/5 blur-3xl rounded-full" />
           <div className="flex items-center gap-4 mb-16">
              <div className="w-10 h-10 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
                 <Music2 size={18} />
              </div>
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-30 text-brand-ink">Modulator</span>
           </div>
           <h3 className="text-2xl font-display text-brand-ink mb-2 group-hover:text-brand-accent transition-colors uppercase tracking-tight">Sonic Lab</h3>
           <p className="text-xs text-brand-muted font-light leading-relaxed mb-12">Synthesize ancient vibrations into modern digital output.</p>
           <div className="h-px w-full bg-white/5 mb-4" />
           <div className="flex justify-between items-center">
              <span className="text-[9px] font-mono text-brand-ink/20">ACCESS_GRANTED</span>
              <div className="w-6 h-6 rounded-full border border-white/10 flex items-center justify-center">
                 <Plus size={12} className="text-brand-accent" />
              </div>
           </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          onClick={() => onNavigate('chart')}
          className="bg-brand-surface rounded-[40px] p-10 border border-white/5 cursor-pointer relative group overflow-hidden"
        >
           <div className="flex items-center gap-4 mb-16">
              <div className="w-10 h-10 rounded-2xl bg-brand-signal/10 border border-brand-signal/20 flex items-center justify-center text-brand-signal">
                 <BarChart3 size={18} />
              </div>
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-30 text-brand-ink">Rankings</span>
           </div>
           <h3 className="text-2xl font-display text-brand-ink mb-2 group-hover:text-brand-signal transition-colors uppercase tracking-tight">Frequency Charts</h3>
           <p className="text-xs text-brand-muted font-light leading-relaxed mb-12">Real-time mapping of global meditational drift patterns.</p>
           <div className="h-px w-full bg-white/5 mb-4" />
           <div className="flex justify-between items-center">
              <span className="text-[9px] font-mono text-brand-ink/20">SYNC_ACTIVE</span>
              <Plus size={16} className="text-brand-signal opacity-40" />
           </div>
        </motion.div>

        <motion.div 
          whileHover={{ y: -5 }}
          onClick={() => onNavigate('store')}
          className="bg-brand-surface rounded-[40px] p-10 border border-white/5 cursor-pointer relative group overflow-hidden md:col-span-2"
        >
           <div className="absolute inset-0 grayscale opacity-5 brightness-200 pointer-events-none">
              <img src="https://picsum.photos/seed/scent/800/400" className="w-full h-full object-cover" />
           </div>
           <div className="flex items-center gap-4 mb-16">
              <div className="w-10 h-10 rounded-2xl bg-brand-accent/10 border border-brand-accent/20 flex items-center justify-center text-brand-accent">
                 <ShoppingBag size={18} />
              </div>
              <span className="text-[10px] font-bold tracking-[0.3em] uppercase opacity-30 text-brand-ink">Handmade</span>
           </div>
           <div className="flex flex-col md:flex-row justify-between items-end gap-12">
              <div className="max-w-xs">
                 <h3 className="text-3xl font-display text-brand-ink mb-4 group-hover:text-brand-accent transition-colors uppercase tracking-tight">Ritual Artifacts</h3>
                 <p className="text-sm text-brand-muted font-light leading-relaxed mb-4">Physical manifestations of digital soundscapes. Hand-turned brass, cedar, and NFC tokens.</p>
              </div>
              <button className="flex-shrink-0 px-8 py-4 rounded-2xl border border-brand-accent/30 text-[10px] font-bold tracking-[0.4em] uppercase text-brand-accent hover:bg-brand-accent hover:text-white transition-all duration-500 whitespace-nowrap">
                 Explore Shop
              </button>
           </div>
        </motion.div>
      </div>
    </div>
  );
}

function ChartView() {
  const [activeTab, setActiveTab] = useState('weekly');
  
  return (
    <div className="px-6 md:px-16 max-w-[1700px] mx-auto py-24 min-h-screen">
      <header className="mb-20">
        <div className="flex items-center gap-6 mb-8">
           <span className="section-tag">INDEX / PERFORMANCE METRICS</span>
           <div className="h-px w-12 bg-brand-accent/30" />
           <span className="text-[10px] font-mono text-brand-ink/20">SEQ_ARCHIVE.001</span>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end border-b border-white/5 pb-12 gap-8">
          <h1 className="editorial-heading text-5xl md:text-8xl text-brand-ink">The Audio <br/> Index</h1>
          <div className="flex gap-12">
            {['weekly', 'rising', 'curated archive'].map(tab => (
              <button 
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`text-[10px] uppercase tracking-[0.4em] font-bold transition-all duration-700 relative pb-2 ${
                  activeTab === tab ? 'text-brand-accent' : 'text-brand-ink/30 hover:text-brand-ink'
                }`}
              >
                {tab}
                {activeTab === tab && <motion.div layoutId="tab-underline" className="absolute bottom-0 left-0 right-0 h-px bg-brand-accent shadow-[0_-5px_10px_rgba(139,92,246,0.3)]" />}
              </button>
            ))}
          </div>
        </div>
      </header>

      <div className="flex flex-col gap-4">
        {[...Array(10)].map((_, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: i * 0.05 }}
            className="bg-brand-surface/40 backdrop-blur-md border border-white/5 rounded-[32px] px-8 md:px-12 py-8 grid grid-cols-[60px_100px_1fr_150px] items-center gap-12 hover:bg-white/5 transition-all duration-700 group cursor-default"
          >
            <div className="flex flex-col gap-1">
               <span className="text-[9px] font-mono text-brand-accent/50 leading-none">RANK</span>
               <span className="font-display text-4xl text-brand-muted font-extralight group-hover:text-brand-accent transition-colors">{i+1 < 10 ? `0${i+1}` : i+1}</span>
            </div>
            <div className="w-[100px] h-[100px] rounded-2xl bg-brand-line relative overflow-hidden contrast-125 grayscale group-hover:grayscale-0 transition-all duration-1000 border border-white/10">
               <img src={`https://picsum.photos/seed/chart${i}/400/400`} className="w-full h-full object-cover opacity-80 group-hover:opacity-100 transition-opacity" />
               <div className="absolute top-2 left-2 flex gap-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-brand-signal shadow-[0_0_8px_rgba(251,146,60,1)]" />
               </div>
            </div>
            <div className="flex-grow min-w-0">
               <div className="flex items-center gap-3 mb-3">
                  <span className="text-[8px] font-mono text-brand-accent border border-brand-accent/40 bg-brand-accent/10 px-2 py-0.5 rounded-full font-bold">LOSSLESS</span>
                  <span className="text-[8px] font-mono text-brand-ink/20">FREQ: {42 + i}Hz</span>
               </div>
               <h3 className="text-2xl font-display font-light mb-1 text-brand-ink/90 group-hover:text-brand-accent transition-colors duration-500 uppercase tracking-tight">
                 {['Ether Stream', 'Diamond Sūtra', 'Bodhi Drift', 'Koan Echo', 'Void Walk'][i % 5]}
               </h3>
               <p className="text-[10px] text-brand-muted uppercase tracking-[0.3em] font-medium opacity-60">Dharma Records • {['Kyoto Space', 'Zen Soul', 'Temple Flow'][i % 3]}</p>
            </div>
            <div className="text-right flex flex-col items-end gap-6">
               <div className="flex gap-1 h-6 items-end group-hover:opacity-100 transition-opacity">
                  {[...Array(8)].map((_, j) => (
                    <div key={j} className="w-0.5 bg-brand-accent/30 h-2 group-hover:h-4 group-hover:bg-brand-accent transition-all duration-500" style={{ transitionDelay: `${j*50}ms` }} />
                  ))}
               </div>
               <button className="text-[10px] uppercase tracking-[0.4em] font-bold text-brand-accent/60 group-hover:text-brand-accent transition-colors duration-500 flex items-center gap-2 group/btn">
                  <span>Profile</span>
                  <div className="w-2 h-2 rounded-full border border-brand-accent/60 group-hover/btn:bg-brand-accent transition-all" />
               </button>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function ExploreView() {
  const categories = [
    { title: "THE SEVEN CONSCIOUSNESSES", img: "brain" },
    { title: "SACRED GEOMETRY SOUNDS", img: "geo" },
    { title: "TEMPLE ARCHIVE COLLECTION", img: "temple" },
    { title: "MINIMALIST ZEN TEXTURES", img: "house" },
    { title: "KIMONO MOUNTAIN CHANTS", img: "mountain" },
    { title: "DIGITAL MEDITATIONS 0.1", img: "digital" },
    { title: "DUSK IN KYOTO", img: "kyoto" },
    { title: "VOID FREQUENCIES", img: "void" },
  ];

  return (
    <div className="min-h-screen bg-brand-charcoal overflow-x-hidden pt-[70px]">
       <header className="px-6 md:px-24 py-40 border-b border-white/5 relative bg-brand-charcoal overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-[-10%] left-[-5%] w-[600px] h-[600px] bg-brand-accent/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-5%] w-[400px] h-[400px] bg-brand-signal/5 blur-[100px] rounded-full" />

        <div className="absolute top-0 right-0 p-12 hidden xl:block text-right">
            <span className="text-[10px] font-mono text-brand-ink/10 block mb-2 uppercase">System_Clock</span>
            <span className="text-xl font-mono text-brand-ink/20 uppercase tracking-widest">A01_FLUX_STABLE</span>
        </div>
        
        <div className="relative z-10 max-w-4xl">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
          >
            <div className="flex items-center gap-6 mb-12">
               <span className="section-tag border-brand-signal/20 text-brand-signal bg-brand-signal/5">Explorer / Collective Unconscious</span>
               <div className="h-px w-24 bg-brand-signal/20" />
            </div>
            <h1 className="editorial-heading text-6xl md:text-[140px] leading-[0.8] mb-16 text-brand-ink uppercase">Horizontal <br/> <span className="text-brand-accent italic opacity-90">Archive.</span></h1>
            <p className="text-xl md:text-2xl text-brand-muted font-light max-w-2xl leading-relaxed">
              Scan through the collective auditory consciousness. A spatial exploration of curated sound textures.
            </p>
          </motion.div>
        </div>
       </header>

       <div className="relative py-32 group">
          <div className="absolute left-10 md:left-24 top-2 text-[10px] font-bold uppercase tracking-[0.5em] text-brand-accent/40 z-10">Scan_Line_01</div>
          <motion.div 
            className="flex gap-8 px-10 md:px-24 overflow-x-scroll no-scrollbar cursor-grab active:cursor-grabbing pb-12"
            whileTap={{ cursor: "grabbing" }}
          >
            {categories.map((cat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: i * 0.1 }}
                whileHover={{ y: -20 }}
                className="flex-shrink-0 w-[400px] md:w-[600px] h-[450px] md:h-[700px] bg-brand-surface rounded-[60px] relative overflow-hidden group/card border border-white/5"
              >
                 <img 
                   src={`https://picsum.photos/seed/${cat.img}/1200/1400`} 
                   referrerPolicy="no-referrer"
                   className="absolute inset-0 w-full h-full object-cover grayscale brightness-50 contrast-125 group-hover/card:scale-110 group-hover/card:grayscale-0 transition-all duration-[2000ms] opacity-60" 
                 />
                 <div className="absolute inset-0 bg-gradient-to-t from-brand-charcoal via-transparent to-brand-accent/5" />
                 
                 <div className="absolute top-10 left-10 right-10 flex justify-between items-start">
                    <span className="text-[10px] font-mono text-brand-ink/40 bg-black/40 backdrop-blur-md px-3 py-1 rounded-full border border-white/5">00{i+1} / FOLDER</span>
                    <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center text-white/50 group-hover/card:text-brand-accent group-hover/card:border-brand-accent transition-all duration-700">
                       <Plus size={20} />
                    </div>
                 </div>

                 <div className="absolute bottom-12 left-12 right-12">
                    <h3 className="text-4xl md:text-5xl font-display text-brand-ink leading-[0.9] tracking-tighter uppercase mb-6 group-hover/card:text-brand-accent transition-colors">
                      {cat.title}
                    </h3>
                    <div className="flex gap-2">
                       <span className="text-[8px] font-bold tracking-widest text-brand-muted bg-white/5 px-3 py-1.5 rounded-full border border-white/10">ARCHIVE_TYPE_0{i % 4}</span>
                       <span className="text-[8px] font-bold tracking-widest text-brand-signal bg-brand-signal/5 px-3 py-1.5 rounded-full border border-brand-signal/20 uppercase">Encrypted</span>
                    </div>
                 </div>
              </motion.div>
            ))}
          </motion.div>
          {/* Scroll Progress Indicator */}
          <div className="max-w-[1700px] mx-auto px-10 md:px-24">
             <div className="h-0.5 bg-white/5 rounded-full relative overflow-hidden">
                <motion.div 
                   animate={{ x: ['0%', '200%'] }}
                   transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
                   className="absolute left-0 top-0 h-full w-1/4 bg-brand-accent/40"
                />
             </div>
          </div>
       </div>

       <section className="px-6 md:px-24 py-40 border-t border-white/5 bg-brand-charcoal">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center max-w-[1700px] mx-auto">
             <motion.div 
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 1.2 }}
             >
                <span className="text-brand-accent text-[11px] font-bold tracking-[0.6em] mb-12 block">CURATED ACCESS</span>
                <h2 className="text-6xl md:text-[88px] font-display font-extralight tracking-tighter leading-none mb-12 uppercase text-brand-ink">
                  Begin your <br/> <span className="italic opacity-30">structured</span> ascent
                </h2>
                <p className="text-brand-muted font-light text-xl leading-relaxed max-w-lg mb-12">
                  Each path is a calibrated sequence of frequencies designed to stabilize cognitive drift. Select a volume to initiate.
                </p>
             </motion.div>
             
             <div className="grid grid-cols-2 gap-px bg-white/5 border border-white/5">
                {['Focus_01', 'Deep_02', 'Void_03', 'Kyoto_04', 'Zen_05', 'Release_06', 'Morning_07', 'Dusk_08'].map(p => (
                  <button key={p} className="p-10 hover:bg-brand-surface transition-all duration-700 text-[10px] uppercase font-mono tracking-widest text-brand-ink/40 hover:text-brand-accent flex justify-between items-center group bg-brand-charcoal">
                    <span>{p}</span>
                    <div className="w-1.5 h-1.5 rounded-full bg-brand-accent/20 group-hover:bg-brand-accent group-hover:shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
                  </button>
                ))}
             </div>
          </div>
       </section>
    </div>
  );
}

function StudioView() {
  const [mood, setMood] = useState('Zen');
  const [isGenerating, setIsGenerating] = useState(false);
  const [hasExtracted, setHasExtracted] = useState(false);

  const startGen = () => {
    if (isGenerating) return;
    setIsGenerating(true);
    setHasExtracted(false);
    setTimeout(() => {
      setIsGenerating(false);
      setHasExtracted(true);
    }, 3500);
  };

  return (
    <div className="px-6 md:px-16 max-w-[1700px] mx-auto py-24 min-h-screen">
      <header className="mb-24 flex flex-col lg:flex-row justify-between items-start lg:items-end gap-12 border-b border-white/5 pb-16 relative">
        <div className="absolute top-[-20%] left-[-10%] w-[400px] h-[400px] bg-brand-accent/5 blur-[100px] rounded-full pointer-events-none" />
        <div>
           <div className="flex items-center gap-4 mb-8">
              <span className="section-tag">SYSTEM // MODULATOR 0.2</span>
              <div className="h-px w-12 bg-brand-accent/30" />
           </div>
           <h1 className="editorial-heading text-5xl md:text-8xl text-brand-ink uppercase">Sonic <br/> Laboratory</h1>
        </div>
        <div className="max-w-md border-l border-brand-accent/20 pl-8">
           <p className="text-brand-muted font-light text-xl leading-relaxed">
             An intuitive console for synthesizing distinct sonic landscapes. Calibrate the elements to achieve specific cognitive resonance.
           </p>
        </div>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-12 mb-24">
        <div className="lg:col-span-1 flex flex-col gap-12">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="bg-brand-surface rounded-[40px] p-8 border border-white/5 relative overflow-hidden"
          >
            <div className="absolute top-0 right-0 w-20 h-20 bg-brand-accent/5 blur-2xl" />
            <h3 className="text-[10px] uppercase font-bold tracking-[0.4em] text-brand-accent mb-10 block opacity-50 font-mono">SELECT_MOOD</h3>
            <div className="flex flex-col gap-3">
              {['Zen_01', 'Rise_02', 'Focus_03', 'Void_04', 'Deep_05'].map(m => (
                <button 
                  key={m}
                  onClick={() => setMood(m)}
                  className={`px-8 py-5 rounded-[20px] transition-all duration-700 text-[10px] uppercase font-mono tracking-widest text-left flex justify-between items-center group ${
                    mood === m ? 'bg-brand-accent text-white shadow-xl shadow-brand-accent/40' : 'bg-white/5 text-brand-ink/30 hover:text-brand-ink hover:bg-white/10'
                  }`}
                >
                  <span>{m}</span>
                  <div className={`w-2 h-2 rounded-full ${mood === m ? 'bg-white shadow-[0_0_8px_white]' : 'bg-white/10 group-hover:bg-brand-accent/40'}`} />
                </button>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="bg-brand-surface rounded-[40px] p-8 border border-white/5"
          >
            <h3 className="text-[10px] uppercase font-bold tracking-[0.4em] text-brand-signal mb-12 block opacity-50 font-mono">CALIBRATION</h3>
            <div className="flex flex-col gap-10">
               {[
                 { label: "Base", val: 72, color: "accent" },
                 { label: "Ether", val: 45, color: "signal" },
                 { label: "Decay", val: 12, color: "accent" }
               ].map(el => (
                 <div key={el.label} className="space-y-4">
                   <div className="flex justify-between text-[9px] uppercase tracking-widest text-brand-muted font-bold">
                     <span className={el.color === 'signal' ? 'text-brand-signal' : 'text-brand-accent'}>{el.label}</span>
                     <span>{el.val}%</span>
                   </div>
                   <div className="w-full h-1 bg-white/5 rounded-full relative overflow-hidden">
                     <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${el.val}%` }}
                        transition={{ duration: 1.5, ease: [0.22, 1, 0.36, 1] }}
                        className={`absolute left-0 top-0 h-full rounded-full ${el.color === 'signal' ? 'bg-brand-signal shadow-[0_0_8px_rgba(251,146,60,0.5)]' : 'bg-brand-accent shadow-[0_0_8px_rgba(139,92,246,0.5)]'}`} 
                      />
                   </div>
                 </div>
               ))}
            </div>
          </motion.div>
        </div>

        <div className="lg:col-span-3 flex flex-col gap-12">
           <div className="aspect-[21/9] bg-brand-surface rounded-[60px] border border-white/5 p-12 flex flex-col items-center justify-center relative overflow-hidden group shadow-2xl">
              {/* Grid Overlay */}
              <div className="absolute inset-0 opacity-[0.03] pointer-events-none" 
                   style={{ backgroundImage: 'linear-gradient(rgba(255,255,255,0.2) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.2) 1px, transparent 1px)', backgroundSize: '60px 60px' }} />
              
              <AnimatePresence mode="wait">
                {isGenerating ? (
                  <motion.div 
                    key="generating"
                    initial={{ opacity: 0, scale: 0.9 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    exit={{ opacity: 0, scale: 1.1 }}
                    transition={{ duration: 1 }}
                    className="flex flex-col items-center gap-12"
                  >
                     <div className="flex gap-3 h-24 items-center">
                       {[...Array(50)].map((_, i) => (
                         <motion.div 
                          key={i}
                          animate={{ height: [4, i % 2 === 0 ? 60 : 40, i % 3 === 0 ? 80 : 20, 4], opacity: [0.1, 1, 0.2, 0.8, 0.1] }}
                          transition={{ duration: 1.2 + Math.random(), repeat: Infinity, delay: i * 0.03 }}
                          className="w-[2px] bg-brand-accent rounded-full shadow-[0_0_10px_rgba(139,92,246,0.6)]"
                         />
                       ))}
                     </div>
                     <p className="text-[11px] uppercase font-mono tracking-[0.8em] text-brand-accent animate-pulse">DNA_SYNTHESIS_ACTIVE...</p>
                  </motion.div>
                ) : hasExtracted ? (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 1.1 }} 
                    animate={{ opacity: 1, scale: 1 }} 
                    className="flex flex-col items-center text-center max-w-lg px-8"
                  >
                     <div className="w-24 h-24 rounded-full bg-brand-accent/20 flex items-center justify-center mb-8 shadow-[0_0_40px_rgba(139,92,246,0.3)] border border-brand-accent/50">
                        <motion.div
                          initial={{ scale: 0 }}
                          animate={{ scale: 1 }}
                          transition={{ type: "spring", damping: 10, stiffness: 100 }}
                        >
                          <Plus size={40} className="text-brand-accent rotate-45" />
                        </motion.div>
                     </div>
                     <span className="text-[10px] uppercase font-mono tracking-[0.5em] text-brand-signal block mb-4 font-bold">PROTOCOL_COMPLETE // SUCCESS</span>
                     <h3 className="text-2xl font-display font-light text-white uppercase tracking-[0.2em] mb-6">Extraction Finalized</h3>
                     <p className="text-brand-muted text-sm leading-relaxed mb-10">
                        Your frequency-matched spiritual artifact has been serialized and is ready for physical anchor anchoring.
                     </p>
                     <div className="flex gap-4">
                        <button className="px-8 py-3 rounded-xl bg-white text-brand-charcoal text-[10px] font-bold uppercase tracking-[0.2em] hover:bg-brand-accent hover:text-white transition-all">Download Artifact</button>
                        <button onClick={() => setHasExtracted(false)} className="px-8 py-3 rounded-xl border border-white/10 text-brand-ink/40 text-[10px] uppercase tracking-[0.2em] hover:text-brand-accent transition-all">New Assembly</button>
                     </div>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="ready"
                    initial={{ opacity: 0 }} 
                    animate={{ opacity: 1 }} 
                    transition={{ duration: 1 }}
                    className="text-center"
                  >
                     <button 
                        onClick={startGen}
                        className="w-32 h-32 rounded-full border border-white/5 flex items-center justify-center mb-16 mx-auto relative cursor-pointer group/play bg-white/5 backdrop-blur-md shadow-2xl hover:border-brand-accent transition-all duration-700 overflow-hidden"
                     >
                        <Play size={32} className="ml-2 text-brand-ink/40 group-hover/play:text-brand-accent group-hover/play:scale-110 transition-all duration-500" />
                        <div className="absolute inset-0 rounded-full border border-brand-accent/20 scale-150 opacity-0 group-hover/play:opacity-100 group-hover/play:scale-100 transition-all duration-[1000ms]" />
                        <div className="absolute inset-0 bg-brand-accent/5 translate-y-full group-hover/play:translate-y-0 transition-transform duration-700" />
                     </button>
                     <span className="text-[10px] uppercase font-mono tracking-[0.5em] text-brand-signal block mb-4 italic font-bold">STATION_ONLINE // {mood}</span>
                     <h3 className="text-3xl font-display font-light text-brand-ink/20 uppercase tracking-[0.2em] group-hover:text-brand-ink transition-colors">Digital Soul Assembly</h3>
                  </motion.div>
                )}
              </AnimatePresence>
           </div>
           
           <div className="flex gap-6">
              <button 
                onClick={hasExtracted ? () => setHasExtracted(false) : startGen}
                disabled={isGenerating}
                className="flex-grow py-8 rounded-3xl bg-brand-accent text-white text-[12px] font-bold uppercase tracking-[0.6em] hover:bg-white hover:text-brand-charcoal transition-all duration-700 disabled:opacity-30 shadow-[0_0_30px_rgba(139,92,246,0.4)]"
              >
                {isGenerating ? 'Synthesizing...' : hasExtracted ? 'Reset Modulator' : 'Assemble Output'}
              </button>

              <button className="px-12 py-8 rounded-3xl border border-white/5 bg-brand-surface text-brand-ink/40 hover:text-brand-accent hover:border-brand-accent/40 transition-all duration-700">
                 <X size={20} />
              </button>
           </div>

           <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
              {[1, 2, 3, 4].map(i => (
                <div key={i} className="p-8 bg-brand-surface rounded-[30px] border border-white/5 hover:border-brand-accent/30 transition-all duration-700 group cursor-pointer relative overflow-hidden">
                   <div className="flex justify-between items-start mb-6">
                      <span className="text-[8px] font-mono text-brand-ink/20 group-hover:text-brand-accent transition-colors">SAMPLE_IDX_{i}</span>
                      <div className="w-1.5 h-1.5 rounded-full bg-white/5 group-hover:bg-brand-accent transition-all duration-500 shadow-[0_0_8px_rgba(139,92,246,0)] group-hover:shadow-[0_0_8px_rgba(139,92,246,0.8)]" />
                   </div>
                   <div className="h-16 w-full img-reveal-container mb-4 opacity-10 group-hover:opacity-100 transition-all duration-1000">
                      <img src={`https://picsum.photos/seed/smpl${i}/600/400`} referrerPolicy="no-referrer" className="img-reveal-img grayscale group-hover:grayscale-0 contrast-125" />
                   </div>
                   <span className="text-[10px] uppercase tracking-widest font-bold text-brand-ink/30 group-hover:text-brand-ink transition-colors">ECHO_STATION_{i}</span>
                   <div className="absolute bottom-0 left-0 h-0.5 bg-brand-accent w-0 group-hover:w-full transition-all duration-700" />
                </div>
              ))}
           </div>
        </div>
      </div>
    </div>
  );
}

function StoreView() {
  return (
    <div className="px-10 md:px-20 max-w-7xl mx-auto py-24 min-h-screen">
      <header className="mb-32 max-w-3xl border-l border-brand-accent/20 pl-12 flex flex-col md:flex-row justify-between items-end gap-12">
        <div>
           <span className="section-tag mb-8 block">TANGIBLE RESONANCE // DEPT. OF OBJECTS</span>
           <h1 className="editorial-heading text-6xl md:text-9xl text-brand-ink">The Archive <br/> Shop</h1>
        </div>
        <p className="text-brand-muted font-light text-xl leading-relaxed max-w-sm">
          Physical artifacts crafted at the boundary of digital meditation. Hand-serialized rituals from the Kyoto laboratory.
        </p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-16 gap-y-32 mb-40">
        {[
          { name: "NFC Resonance Card", price: "24", type: "Digital Hybrid", material: "Hand-pressed Cardboard" },
          { name: "Monastery Scent No.1", price: "72", type: "Olfactory", material: "Cedar / Sandalwood" },
          { name: "Bodhi Pulse Poster", price: "48", type: "Visual", material: "200gsm Silk Paper" },
          { name: "Meditation Gong (Mini)", price: "128", type: "Instrument", material: "Hand-turned Brass" },
          { name: "Temple Fabric Totem", price: "84", type: "Object", material: "Recycled Monk Robes" },
          { name: "Void Echo Audio Unit", price: "320", type: "Hardware", material: "Anodized Aluminum" }
        ].map((item, i) => (
          <motion.div 
            key={i} 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: i * 0.1 }}
            className="group cursor-pointer flex flex-col"
          >
            <div className="aspect-[4/5] img-reveal-container border border-black/5 mb-10 bg-brand-surface relative overflow-hidden">
              <img src={`https://picsum.photos/seed/obj${i}/1200/1500`} className="img-reveal-img grayscale opacity-20 group-hover:opacity-100 transition-all duration-[1500ms]" />
              <div className="absolute top-8 left-8">
                 <span className="text-[9px] font-mono font-bold text-brand-accent uppercase bg-white/80 backdrop-blur-md px-3 py-1 border border-black/5">BATCH_01.{i+1}</span>
              </div>
              <div className="absolute inset-0 bg-brand-charcoal/30 group-hover:bg-transparent transition-colors duration-1000" />
              <button className="absolute bottom-8 right-8 w-14 h-14 border border-black/10 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-700 hover:border-brand-accent hover:bg-brand-accent hover:text-white translate-y-4 group-hover:translate-y-0 bg-white shadow-2xl">
                 <Plus size={18} />
              </button>
            </div>
            <div className="flex justify-between items-start pt-2">
               <div>
                  <div className="flex items-center gap-3 mb-3">
                     <span className="text-[8px] font-mono text-brand-ink/20 uppercase">{item.type}</span>
                     <div className="h-px w-6 bg-black/5" />
                  </div>
                  <h3 className="text-2xl font-display font-light text-brand-ink group-hover:text-brand-accent transition-colors duration-700 uppercase tracking-tight leading-none mb-3">{item.name}</h3>
                  <p className="text-[10px] text-brand-muted uppercase tracking-widest font-mono opacity-40">{item.material}</p>
               </div>
               <div className="flex flex-col gap-1">
                  <span className="text-[11px] font-bold text-brand-accent font-mono tracking-tighter">${item.price}</span>
                  <div className="h-0.5 w-full bg-brand-accent/10" />
               </div>
            </div>
          </motion.div>
        ))}
      </div>

       <section className="mb-40 py-32 border-t border-black/5 group bg-brand-surface/50 px-12 md:px-24 -mx-10 md:-mx-20">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          <div className="flex items-center gap-6 mb-12">
             <div className="h-px w-12 bg-black/10" />
             <span className="section-tag">CULTURAL ETHOS</span>
             <div className="h-px w-12 bg-black/10" />
          </div>
          <h2 className="text-5xl md:text-7xl font-display font-extralight mb-12 leading-[1.1] text-brand-ink tracking-tight uppercase">
            Bridging the gap between <span className="text-brand-accent font-light">meditational</span> ascent and physical artifact.
          </h2>
          <p className="text-brand-muted font-light text-xl leading-relaxed max-w-2xl mb-16">
            We collaborate with traditional craftsmen to serialize rituals. Providing a tangible anchor in the age of digital cognitive drift.
          </p>
          <button className="px-16 py-6 border border-brand-accent/40 text-[11px] uppercase tracking-[0.6em] font-bold text-brand-accent hover:bg-brand-accent hover:text-white transition-all duration-700">
             Read Protocol
          </button>
        </div>
      </section>
    </div>
  );
}


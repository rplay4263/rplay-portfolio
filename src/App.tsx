/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { PenTool, Video, MonitorPlay, Mail, Phone, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

type Page = 'home' | 'about' | 'services' | 'clients' | 'works' | 'shorts' | 'contact';

const PageWrapper = ({ children, isHome = false }: { children: React.ReactNode, isHome?: boolean }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.4 }}
    className={`flex-grow w-full ${isHome ? '' : 'pt-[100px]'}`}
  >
    {children}
  </motion.div>
);

const Navbar = ({ currentPage, navigateTo }: { currentPage: Page, navigateTo: (page: Page) => void }) => {
  const navLinks = [
    { id: 'about', label: 'About' },
    { id: 'services', label: 'Services' },
    { id: 'clients', label: 'Clients' },
  ];
  const navLinksRight = [
    { id: 'works', label: 'Works' },
    { id: 'shorts', label: 'Shorts' },
    { id: 'contact', label: 'Contact' },
  ];

  return (
    <nav className="fixed z-[2000] top-0 w-full transition-all duration-300" style={{ background: 'rgba(5, 5, 5, 0.9)', backdropFilter: 'blur(15px)', borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-4 flex flex-col md:flex-row items-center justify-between font-semibold text-[10px] md:text-xs tracking-[0.1em] md:tracking-[0.2em] uppercase gap-y-3 relative">
        
        <button onClick={() => navigateTo('home')} className="md:absolute md:left-1/2 md:top-1/2 md:transform md:-translate-x-1/2 md:-translate-y-1/2 cursor-pointer hover:scale-105 transition-transform z-10">
          <span className="nav-logo-text text-lg md:text-xl font-black tracking-tighter">R-PLAY</span>
        </button>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 w-full md:w-1/3 md:justify-start">
          {navLinks.map(link => (
            <button key={link.id} onClick={() => navigateTo(link.id as Page)} className={`nav-link cursor-pointer hover:text-white transition-colors ${currentPage === link.id ? 'text-yellow-500 font-bold' : 'text-gray-400'}`}>
              {link.label}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap justify-center gap-4 md:gap-8 w-full md:w-1/3 md:justify-end">
          {navLinksRight.map(link => (
            <button key={link.id} onClick={() => navigateTo(link.id as Page)} className={`nav-link cursor-pointer hover:text-white transition-colors ${currentPage === link.id ? 'text-yellow-500 font-bold' : 'text-gray-400'}`}>
              {link.label}
            </button>
          ))}
        </div>
        
      </div>
    </nav>
  );
};

const Home = ({ navigateTo }: { navigateTo: (page: Page) => void }) => (
  <PageWrapper isHome>
    <section className="relative flex flex-col items-center justify-center text-center w-full min-h-screen">
      <img src="https://images.unsplash.com/photo-1533130061792-64b345e4a833?auto=format&fit=crop&w=2000&q=80" alt="BG" className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none" referrerPolicy="no-referrer" />
      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent pointer-events-none"></div>
      
      <div className="relative z-10 w-full px-4 pt-20 md:pt-0">
        <h1 className="rplay-massive mb-2">R-PLAY</h1>
        <h2 className="text-xl md:text-4xl font-light text-white mb-4 md:mb-6 tracking-tight">
          당신의 브랜드가 <span className="font-bold text-yellow-500">영화</span>가 되는 순간
        </h2>
        <p className="text-xs md:text-base text-gray-400 font-light tracking-[0.1em] md:tracking-[0.2em] mb-10 md:mb-16 max-w-2xl mx-auto leading-relaxed px-2">
          10년의 노하우, 드론과 시네마 카메라가 빚어내는 압도적인 스케일.<br className="hidden md:block"/>우리는 평범함을 거부하고 완벽한 시각적 서사를 창조합니다.
        </p>
        <button onClick={() => navigateTo('works')} className="shiny-cta text-sm md:text-base">포트폴리오 감상하기</button>
      </div>
    </section>
  </PageWrapper>
);

const About = ({ navigateTo }: { navigateTo: (page: Page) => void }) => (
  <PageWrapper>
    <div className="max-w-5xl mx-auto px-4 md:px-6 pb-24 md:pb-32 pt-6 md:pt-10">
      <div className="text-center mb-10 md:mb-16">
        <h2 className="text-3xl md:text-6xl font-black text-white tracking-tight uppercase mb-4 md:mb-6 leading-tight">
          Beyond Video,<br/>
          <span className="nav-logo-text leading-relaxed">Accelerating Growth</span>
        </h2>
        <div className="w-16 md:w-20 h-1 bg-yellow-500 mx-auto mt-6 md:mt-8 mb-10 md:mb-16"></div>
      </div>

      <div className="space-y-8 md:space-y-12 text-center md:text-left text-gray-300 font-light leading-relaxed md:leading-loose text-base md:text-xl break-keep px-2">
        <p className="text-white text-xl md:text-3xl font-medium leading-relaxed">
          "R-PLAY STUDIO는 단순한 영상 제작사가 아닙니다.<br className="hidden md:block"/>우리는 파트너의 <strong className="text-yellow-500">비즈니스 성공을 함께 설계하는 크리에이티브 파트너</strong>입니다."
        </p>
        <p>
          현대자동차, 포르쉐, KB국민은행 등 수많은 글로벌 브랜드와 대형 크리에이터들이 알플레이를 선택한 이유는 명확합니다. 우리는 단순히 보기 좋은 영상을 만드는 것을 넘어, <strong>브랜드의 핵심 가치를 발굴하고 타겟의 마음을 움직이는 전략</strong>을 세웁니다.
        </p>
        <p>
          유튜브 채널의 폭발적인 성장을 이끄는 트렌디한 기획력부터, 10년 이상의 시네마틱 촬영 기술, 그리고 기업의 품격을 높이는 세련된 후반 작업까지. <strong>알플레이의 영상은 곧 기업의 실질적인 도약과 매출 상승으로 이어집니다.</strong>
        </p>
        <p className="text-yellow-500 font-medium">
          단순한 외주를 넘어, 당신의 브랜드가 시장의 룰을 바꾸는 그 여정에 R-PLAY STUDIO가 함께하겠습니다.
        </p>
      </div>
      
      <div className="mt-16 md:mt-20 flex justify-center">
        <button onClick={() => navigateTo('contact')} className="shiny-cta text-sm md:text-base">우리와 함께 성장하기</button>
      </div>
    </div>
  </PageWrapper>
);

const Services = () => (
  <PageWrapper>
    <div className="max-w-6xl mx-auto px-4 md:px-6 pb-24 md:pb-32">
      <div className="text-center mb-12 md:mb-20">
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase">Our Services</h2>
        <div className="w-16 md:w-20 h-1 bg-yellow-500 mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 md:gap-8">
        <div className="hover-card border border-zinc-800 rounded-2xl md:rounded-3xl bg-zinc-950/80 p-8 md:p-10 relative overflow-hidden backdrop-blur-sm">
          <div className="absolute -right-4 -top-4 text-[100px] md:text-[120px] font-black text-zinc-800/30 select-none">01</div>
          <PenTool className="w-8 h-8 md:w-10 md:h-10 text-yellow-500 mb-6 md:mb-8 relative z-10" />
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 relative z-10">Planning</h3>
          <h4 className="text-base md:text-lg text-yellow-500 font-medium mb-4 md:mb-6 relative z-10">기획</h4>
          <p className="text-sm md:text-base text-gray-400 font-light leading-relaxed relative z-10">영상의 목적과 타겟을 명확히 파악하여, 브랜드의 아이덴티티를 가장 잘 보여줄 수 있는 독창적인 영상 컨셉과 스토리를 기획합니다.</p>
        </div>
        <div className="hover-card border border-zinc-800 rounded-2xl md:rounded-3xl bg-zinc-950/80 p-8 md:p-10 relative overflow-hidden backdrop-blur-sm">
          <div className="absolute -right-4 -top-4 text-[100px] md:text-[120px] font-black text-zinc-800/30 select-none">02</div>
          <Video className="w-8 h-8 md:w-10 md:h-10 text-yellow-500 mb-6 md:mb-8 relative z-10" />
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 relative z-10">Shooting</h3>
          <h4 className="text-base md:text-lg text-yellow-500 font-medium mb-4 md:mb-6 relative z-10">촬영</h4>
          <p className="text-sm md:text-base text-gray-400 font-light leading-relaxed relative z-10">10년 이상의 촬영 노하우와 시네마 카메라, 드론, 슈팅카 등 특수 장비를 총동원하여 기획에 완벽히 부합하는 고품질 영상을 포착합니다.</p>
        </div>
        <div className="hover-card border border-zinc-800 rounded-2xl md:rounded-3xl bg-zinc-950/80 p-8 md:p-10 relative overflow-hidden backdrop-blur-sm">
          <div className="absolute -right-4 -top-4 text-[100px] md:text-[120px] font-black text-zinc-800/30 select-none">03</div>
          <MonitorPlay className="w-8 h-8 md:w-10 md:h-10 text-yellow-500 mb-6 md:mb-8 relative z-10" />
          <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 relative z-10">Editing</h3>
          <h4 className="text-base md:text-lg text-yellow-500 font-medium mb-4 md:mb-6 relative z-10">편집</h4>
          <p className="text-sm md:text-base text-gray-400 font-light leading-relaxed relative z-10">감각적인 컷 편집, 색보정(DI), 모션그래픽을 통해 영상의 흐름과 분위기를 완벽하게 조율하여 최종 결과물의 완성도를 극대화합니다.</p>
        </div>
      </div>
    </div>
  </PageWrapper>
);

const Counter = ({ target, isDecimal = false }: { target: number, isDecimal?: boolean }) => {
  const [count, setCount] = useState(0);
  
  useEffect(() => {
    let start = 0;
    const duration = 2000;
    const increment = target / (duration / 16);
    
    const timer = setInterval(() => {
      start += increment;
      if (start >= target) {
        setCount(target);
        clearInterval(timer);
      } else {
        setCount(start);
      }
    }, 16);
    
    return () => clearInterval(timer);
  }, [target]);

  return <span>{isDecimal ? count.toFixed(2) : Math.ceil(count)}</span>;
};

const Clients = () => (
  <PageWrapper>
    <div className="max-w-7xl mx-auto px-4 md:px-6 pb-24 md:pb-32">
      <div className="text-center mb-12 md:mb-20">
        <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase">Trusted By</h2>
        <p className="text-xs md:text-sm text-gray-400 mt-4 font-light tracking-widest">글로벌 기업들이 선택한 R-PLAY</p>
        <div className="w-16 md:w-20 h-1 bg-yellow-500 mx-auto mt-6"></div>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-8 md:gap-12 items-center justify-items-center bg-zinc-900/30 p-8 md:p-12 rounded-2xl md:rounded-3xl border border-zinc-800 mb-16 md:mb-32">
        <img src="https://upload.wikimedia.org/wikipedia/commons/4/44/Hyundai_Motor_Company_logo.svg" alt="Hyundai" className="h-8 md:h-12 filter invert opacity-50 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/4/47/KIA_logo2021.svg" alt="KIA" className="h-6 md:h-8 filter invert opacity-50 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/b/b2/Porsche_wordmark.svg" alt="Porsche" className="h-4 md:h-6 filter invert opacity-50 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/f/f4/BMW_logo_%28gray%29.svg" alt="BMW" className="h-10 md:h-14 filter invert opacity-50 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
        <img src="https://upload.wikimedia.org/wikipedia/commons/e/e4/MINI_logo.svg" alt="MINI" className="h-10 md:h-14 filter invert opacity-50 hover:opacity-100 transition-opacity" referrerPolicy="no-referrer" />
        <span className="text-lg md:text-xl font-black text-gray-500 hover:text-white transition-colors">KB국민은행</span>
        <span className="text-lg md:text-xl font-black text-gray-500 hover:text-white transition-colors">국토교통부</span>
        <span className="text-lg md:text-xl font-black text-gray-500 hover:text-white transition-colors">소방청</span>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 text-center">
        <div className="p-6 md:p-8 border border-zinc-800 rounded-xl md:rounded-2xl bg-zinc-950/50">
          <h3 className="text-4xl md:text-6xl font-black text-yellow-500 mb-2"><Counter target={10} />+</h3>
          <p className="text-[10px] md:text-xs text-gray-400 tracking-[0.1em] md:tracking-[0.2em] uppercase font-bold">Years Experience</p>
        </div>
        <div className="p-6 md:p-8 border border-zinc-800 rounded-xl md:rounded-2xl bg-zinc-950/50">
          <h3 className="text-4xl md:text-6xl font-black text-yellow-500 mb-2"><Counter target={50} />+</h3>
          <p className="text-[10px] md:text-xs text-gray-400 tracking-[0.1em] md:tracking-[0.2em] uppercase font-bold">Partner Clients</p>
        </div>
        <div className="p-6 md:p-8 border border-zinc-800 rounded-xl md:rounded-2xl bg-zinc-950/50">
          <h3 className="text-4xl md:text-6xl font-black text-yellow-500 mb-2"><Counter target={500} />+</h3>
          <p className="text-[10px] md:text-xs text-gray-400 tracking-[0.1em] md:tracking-[0.2em] uppercase font-bold">Total Projects</p>
        </div>
        <div className="p-6 md:p-8 border border-zinc-800 rounded-xl md:rounded-2xl bg-zinc-950/50">
          <h3 className="text-4xl md:text-6xl font-black text-yellow-500 mb-2"><Counter target={100} />%</h3>
          <p className="text-[10px] md:text-xs text-gray-400 tracking-[0.1em] md:tracking-[0.2em] uppercase font-bold">In-house Production</p>
        </div>
      </div>
    </div>
  </PageWrapper>
);

const Works = ({ openModal }: { openModal: (id: string) => void }) => {
  const works = [
    { id: '0VAeLyDGbC4', category: 'Automotive', title: '현대자동차 × 우파TV' },
    { id: 'EOGdqS6ekK4', category: 'Campaign', title: '현대자동차 넥쏘 연비왕' },
    { id: 'OMUaq0_Q_3c', category: 'Creator Collab', title: 'WOOPA TV 람보르기니' },
    { id: '8fHfLYzrFGA', category: 'Brand Film', title: 'M리무진 특장차 홍보' },
    { id: 'mwdY84nxOws', category: 'Process Film', title: 'M리무진 전착공정' },
    { id: '78sWszem5q0', category: 'Info-tainment', title: 'KB국민은행 플레이스101' },
  ];

  return (
    <PageWrapper>
      <div className="max-w-[1400px] mx-auto px-4 md:px-6 pb-24 md:pb-32">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase">All Works</h2>
          <div className="w-16 md:w-20 h-1 bg-yellow-500 mx-auto mt-6 mb-4"></div>
          <p className="text-sm md:text-base text-gray-400 font-light">클릭 시 전체 화면으로 영상을 감상하실 수 있습니다.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {works.map(work => (
            <div key={work.id} onClick={() => openModal(work.id)} className="hover-card work-item border border-zinc-800 rounded-xl md:rounded-2xl overflow-hidden relative aspect-[16/9] bg-black cursor-pointer">
              <img src={`https://img.youtube.com/vi/${work.id}/maxresdefault.jpg`} className="hover-img w-full h-full object-cover" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
              <div className="play-icon"></div>
              <div className="absolute bottom-4 left-4 right-4 md:bottom-6 md:left-6 md:right-6">
                <p className="text-[9px] md:text-[10px] text-yellow-500 uppercase tracking-widest font-bold mb-1">{work.category}</p>
                <h3 className="text-base md:text-xl font-bold text-white leading-tight">{work.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
};

const Shorts = ({ openModal }: { openModal: (id: string) => void }) => {
  const shorts = [
    { id: 'ljw0GRQQTd4', category: 'Deutsch Motors', title: '포르쉐/BMW 숏폼' },
    { id: 'YHIUZb7QiEc', category: 'Deutsch Motors', title: '트렌디 차량 리뷰' },
    { id: 'xPjhsueelsw', category: 'R-PLAY STUDIO', title: '자체 제작 숏폼 #1' },
    { id: 'ansYpytptmY', category: 'R-PLAY STUDIO', title: '자체 제작 숏폼 #2' },
  ];

  return (
    <PageWrapper>
      <div className="max-w-[1200px] mx-auto px-4 md:px-6 pb-24 md:pb-32">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase">Shorts</h2>
          <div className="w-16 md:w-20 h-1 bg-yellow-500 mx-auto mt-6 mb-4"></div>
          <p className="text-sm md:text-base text-gray-400 font-light">모바일 트렌드를 이끄는 세로형 포트폴리오</p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {shorts.map(short => (
            <div key={short.id} onClick={() => openModal(short.id)} className="hover-card short-item border border-zinc-800 rounded-xl md:rounded-2xl overflow-hidden relative aspect-[9/16] bg-zinc-900 cursor-pointer">
              <img src={`https://img.youtube.com/vi/${short.id}/hqdefault.jpg`} className="hover-img w-full h-full object-cover scale-110" referrerPolicy="no-referrer" />
              <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-transparent to-transparent"></div>
              <div className="play-icon"></div>
              <div className="absolute bottom-4 left-3 right-3 md:bottom-6 md:left-4 md:right-4">
                <p className="text-[8px] md:text-[10px] text-yellow-500 uppercase font-bold">{short.category}</p>
                <h3 className="text-xs md:text-sm font-bold text-white leading-tight mt-1">{short.title}</h3>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageWrapper>
  );
};

const Contact = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      alert('프로젝트 문의가 성공적으로 접수되었습니다. 빠르게 회신드리겠습니다!');
      setIsSubmitting(false);
      (e.target as HTMLFormElement).reset();
    }, 1000);
  };

  return (
    <PageWrapper>
      <div className="max-w-6xl mx-auto px-4 md:px-6 pb-24 md:pb-32">
        <div className="text-center mb-12 md:mb-16">
          <h2 className="text-3xl md:text-5xl font-black text-white tracking-tight uppercase">Contact Us</h2>
          <div className="w-16 md:w-20 h-1 bg-yellow-500 mx-auto mt-6 mb-4"></div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 md:gap-16 bg-zinc-900/30 p-6 md:p-16 rounded-2xl md:rounded-3xl border border-zinc-800">
          <div className="space-y-6 md:space-y-8 flex flex-col justify-center">
            <div>
              <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">Let's create something <span className="text-yellow-500">timeless.</span></h3>
              <p className="text-sm md:text-base text-gray-400 leading-relaxed">어떤 영상을 기획 중이신가요?<br/>간단한 정보와 예산을 남겨주시면, R-PLAY의 전문가가 가장 최적화된 제작 솔루션을 제안해 드립니다.</p>
            </div>
            <div className="space-y-4 pt-6 md:pt-8 border-t border-zinc-800">
              <div className="flex items-center gap-4 text-sm md:text-base text-gray-300"><Mail className="text-yellow-500 w-5 h-5" /><span>hello@rplaystudio.com</span></div>
              <div className="flex items-center gap-4 text-sm md:text-base text-gray-300"><Phone className="text-yellow-500 w-5 h-5" /><span>02-1234-5678</span></div>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5 md:space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6">
              <div>
                <label className="block text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Name / Company *</label>
                <input type="text" name="name" className="form-input" placeholder="담당자 성함 또는 기업명" required />
              </div>
              <div>
                <label className="block text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Email *</label>
                <input type="email" name="email" className="form-input" placeholder="회신받으실 이메일 주소" required />
              </div>
            </div>
            <div>
              <label className="block text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Budget Range</label>
              <select name="budget" className="form-input text-gray-400">
                <option value="선택안함">예산을 선택해주세요 (선택)</option>
                <option value="500만원 이하">500만원 이하</option>
                <option value="500만원 ~ 1000만원">500만원 ~ 1,000만원</option>
                <option value="1000만원 이상">1,000만원 이상</option>
              </select>
            </div>
            <div>
              <label className="block text-[10px] md:text-xs font-bold text-gray-500 uppercase tracking-widest mb-2">Project Details *</label>
              <textarea name="details" className="form-input h-28 md:h-32 resize-none" placeholder="원하시는 영상 방향성이나 참고 레퍼런스를 적어주세요." required></textarea>
            </div>
            <button type="submit" disabled={isSubmitting} className="shiny-cta w-full text-sm md:text-lg mt-2 md:mt-4">
              {isSubmitting ? '전송 중...' : '프로젝트 문의 접수하기'}
            </button>
          </form>
        </div>
      </div>
    </PageWrapper>
  );
};

const Footer = () => (
  <footer className="mt-auto py-8 md:py-10 px-4 md:px-6 border-t border-zinc-900 bg-black">
    <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
      <p className="text-[10px] md:text-xs text-gray-600 font-light tracking-widest text-center md:text-left">© 2026 R-PLAY STUDIO. ALL RIGHTS RESERVED.</p>
    </div>
  </footer>
);

const VideoModal = ({ video, onClose }: { video: { id: string, isShort: boolean } | null, onClose: () => void }) => {
  if (!video) return null;

  return (
    <div className="fixed z-[3000] inset-0 bg-black/95 backdrop-blur-md flex items-center justify-center p-4" onClick={onClose}>
      <div 
        className={`bg-[#0a0a0a] p-4 rounded-2xl w-full border border-[#333] relative transform transition-transform ${video.isShort ? 'max-w-[400px] mx-auto' : 'max-w-[1100px]'}`}
        onClick={e => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute -top-10 right-0 md:-top-9 md:right-1 text-yellow-500 text-4xl cursor-pointer z-10">
          <X className="w-8 h-8" />
        </button>
        <div className={`relative w-full overflow-hidden rounded-lg bg-black ${video.isShort ? 'pt-[177.77%]' : 'pt-[56.25%]'}`}>
          <iframe 
            src={`https://www.youtube.com/embed/${video.id}?autoplay=1`} 
            allow="autoplay; fullscreen" 
            allowFullScreen
            className="absolute top-0 left-0 w-full h-full border-none"
          ></iframe>
        </div>
      </div>
    </div>
  );
};

export default function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [modalVideo, setModalVideo] = useState<{ id: string, isShort: boolean } | null>(null);

  const navigateTo = (page: Page) => {
    setCurrentPage(page);
    window.scrollTo(0, 0);
  };

  return (
    <>
      <Navbar currentPage={currentPage} navigateTo={navigateTo} />
      
      <main className="flex-grow flex flex-col pt-[100px] min-h-screen">
        <AnimatePresence mode="wait">
          {currentPage === 'home' && <motion.div key="home" className="w-full flex-grow flex flex-col"><Home navigateTo={navigateTo} /></motion.div>}
          {currentPage === 'about' && <motion.div key="about" className="w-full flex-grow flex flex-col"><About navigateTo={navigateTo} /></motion.div>}
          {currentPage === 'services' && <motion.div key="services" className="w-full flex-grow flex flex-col"><Services /></motion.div>}
          {currentPage === 'clients' && <motion.div key="clients" className="w-full flex-grow flex flex-col"><Clients /></motion.div>}
          {currentPage === 'works' && <motion.div key="works" className="w-full flex-grow flex flex-col"><Works openModal={(id) => setModalVideo({ id, isShort: false })} /></motion.div>}
          {currentPage === 'shorts' && <motion.div key="shorts" className="w-full flex-grow flex flex-col"><Shorts openModal={(id) => setModalVideo({ id, isShort: true })} /></motion.div>}
          {currentPage === 'contact' && <motion.div key="contact" className="w-full flex-grow flex flex-col"><Contact /></motion.div>}
        </AnimatePresence>
      </main>

      <Footer />

      <VideoModal video={modalVideo} onClose={() => setModalVideo(null)} />
    </>
  );
}

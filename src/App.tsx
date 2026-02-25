/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  LayoutDashboard, 
  ClipboardList, 
  Search, 
  User, 
  Bell, 
  TrendingUp, 
  Clock, 
  Smile, 
  ChevronRight, 
  Plus, 
  CheckCircle2, 
  Circle, 
  Lock, 
  ArrowLeft, 
  Star, 
  Verified, 
  QrCode,
  ArrowRight,
  Store,
  Compass,
  Heart,
  Info
} from 'lucide-react';
import { Screen, Task, Partner } from './types';
import { MOCK_TASKS, MOCK_PARTNERS, MOCK_REVIEWS } from './constants';

// --- Components ---

const BottomNav = ({ active, onChange }: { active: Screen, onChange: (s: Screen) => void }) => {
  const navItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Inicio' },
    { id: 'tasks', icon: ClipboardList, label: 'Plan' },
    { id: 'explorer', icon: Search, label: 'Explorar' },
    { id: 'profile', icon: User, label: 'Perfil' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 glass-panel border-t border-white/5 pb-8 pt-3 px-6 flex justify-between items-center z-50">
      {navItems.map((item) => (
        <button
          key={item.id}
          onClick={() => onChange(item.id as Screen)}
          className={`flex flex-col items-center gap-1 transition-colors ${active === item.id ? 'text-primary' : 'text-slate-500'}`}
        >
          <item.icon size={24} />
          <span className="text-[10px] font-medium">{item.label}</span>
        </button>
      ))}
      <div className="absolute -top-6 left-1/2 -translate-x-1/2">
        <button className="bg-primary text-white p-4 rounded-full shadow-lg shadow-primary/30 active:scale-95 transition-transform">
          <Plus size={24} />
        </button>
      </div>
    </nav>
  );
};

const WelcomeScreen = ({ onSelect }: { onSelect: (role: 'business' | 'consumer') => void }) => (
  <div className="min-h-screen flex flex-col p-6 justify-between relative overflow-hidden">
    <div className="absolute -top-[20%] -right-[20%] w-[80%] h-[60%] bg-primary/5 blur-[100px] rounded-full" />
    
    <div className="flex flex-col items-center justify-center flex-1 gap-8">
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="relative w-32 h-32 flex items-center justify-center bg-slate-900 border border-primary/20 rounded-3xl shadow-2xl shadow-primary/20"
      >
        <div className="text-primary flex flex-col items-center">
          <Verified size={64} />
        </div>
      </motion.div>

      <div className="text-center space-y-2">
        <h1 className="text-3xl font-bold font-display">Bienvenido</h1>
        <p className="text-slate-400 max-w-[280px] mx-auto">
          Elige tu experiencia para comenzar con nuestra plataforma.
        </p>
      </div>
    </div>

    <div className="flex flex-col gap-4 pb-8">
      <button 
        onClick={() => onSelect('business')}
        className="group flex items-center justify-between w-full h-16 px-6 bg-primary rounded-2xl shadow-lg shadow-primary/20 active:scale-[0.98] transition-all"
      >
        <div className="flex items-center gap-4">
          <div className="p-2 bg-white/20 rounded-lg">
            <Store className="text-white" size={20} />
          </div>
          <div className="flex flex-col items-start">
            <span className="text-white text-sm font-semibold">Business Login</span>
            <span className="text-white/80 text-xs">Gestión de Establecimiento</span>
          </div>
        </div>
        <ArrowRight className="text-white group-hover:translate-x-1 transition-transform" size={20} />
      </button>

      <button 
        onClick={() => onSelect('consumer')}
        className="group flex items-center justify-between w-full h-16 px-6 bg-transparent border border-primary/40 rounded-2xl active:scale-[0.98] transition-all"
      >
        <div className="flex items-center gap-4">
          <div className="p-2 bg-slate-800 rounded-lg border border-slate-700">
            <Compass className="text-primary" size={20} />
          </div>
          <div className="flex flex-col items-start">
            <span className="text-white text-sm font-semibold">Consumer Explorer</span>
            <span className="text-slate-400 text-xs">Explorar Experiencias</span>
          </div>
        </div>
        <ArrowRight className="text-primary group-hover:translate-x-1 transition-transform" size={20} />
      </button>
      
      <p className="text-center text-[10px] text-slate-600 mt-4">
        Version 3.0.1 • Powered by Nova Hospitality
      </p>
    </div>
  </div>
);

const DashboardScreen = () => (
  <div className="p-6 pb-32 space-y-6">
    <header className="flex justify-between items-center">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 bg-gradient-to-br from-primary to-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
          <Verified className="text-white" size={20} />
        </div>
        <div>
          <h1 className="text-sm font-bold uppercase tracking-tight">Consultoría</h1>
          <p className="text-[10px] text-primary font-medium uppercase tracking-wider">Aliados del Sabor</p>
        </div>
      </div>
      <button className="relative p-2 rounded-full bg-slate-800 border border-white/5">
        <Bell size={20} />
        <span className="absolute top-2 right-2 w-2 h-2 bg-red-500 rounded-full border-2 border-slate-900" />
      </button>
    </header>

    <div>
      <h2 className="text-2xl font-bold">Dashboard Ejecutivo</h2>
      <p className="text-sm text-slate-400">Resumen de cultura de servicio</p>
    </div>

    <div className="bg-slate-800/50 border border-white/5 rounded-3xl p-6 space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Service Score</h3>
        <span className="px-2 py-1 rounded bg-green-500/10 text-green-400 text-xs font-bold flex items-center gap-1">
          <TrendingUp size={12} /> +2.4%
        </span>
      </div>
      
      <div className="relative flex justify-center py-4">
        <div className="w-48 h-48 rounded-full border-[12px] border-slate-700 flex flex-col items-center justify-center relative">
          <div className="absolute inset-0 border-[12px] border-primary rounded-full border-t-transparent border-l-transparent rotate-45" />
          <span className="text-5xl font-bold">8.7</span>
          <span className="text-xs text-slate-400 font-medium">Excelente</span>
        </div>
      </div>
      
      <p className="text-center text-[10px] text-slate-500">Puntaje basado en las últimas 48h</p>
    </div>

    <div className="grid grid-cols-2 gap-4">
      <div className="bg-slate-800/50 border border-white/5 p-4 rounded-2xl space-y-2">
        <div className="p-2 bg-blue-500/10 rounded-lg w-fit">
          <Clock className="text-blue-400" size={20} />
        </div>
        <div className="text-2xl font-bold">4m 12s</div>
        <p className="text-[10px] text-slate-500">Tiempo prom. atención</p>
      </div>
      <div className="bg-slate-800/50 border border-white/5 p-4 rounded-2xl space-y-2">
        <div className="p-2 bg-purple-500/10 rounded-lg w-fit">
          <Smile className="text-purple-400" size={20} />
        </div>
        <div className="text-2xl font-bold">94%</div>
        <p className="text-[10px] text-slate-500">Satisfacción Cliente</p>
      </div>
    </div>

    <div className="bg-slate-800/50 border border-white/5 p-6 rounded-3xl space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-semibold">Plan de Acción Activo</h3>
        <button className="text-xs text-primary font-semibold">Ver detalles</button>
      </div>
      <div className="space-y-2">
        <div className="flex justify-between text-sm">
          <span className="font-medium">Mejora de Bienvenida</span>
          <span className="text-primary font-bold">75%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2">
          <div className="bg-primary h-2 rounded-full" style={{ width: '75%' }} />
        </div>
      </div>
      <p className="text-[10px] text-slate-500">Próxima revisión: Jueves 24 Oct</p>
      <div className="flex -space-x-2">
        {[1,2,3].map(i => (
          <img key={i} src={`https://picsum.photos/seed/user${i}/100/100`} className="w-8 h-8 rounded-full border-2 border-slate-800" alt="team" />
        ))}
        <div className="w-8 h-8 rounded-full bg-slate-700 border-2 border-slate-800 flex items-center justify-center text-[10px] font-bold">+2</div>
      </div>
    </div>

    <button className="w-full bg-gradient-to-r from-primary to-cyan-600 text-white font-bold py-4 rounded-2xl shadow-lg shadow-primary/20 flex items-center justify-center gap-2 active:scale-95 transition-transform">
      <Plus size={20} /> Registrar Evidencia
    </button>
  </div>
);

const TasksScreen = () => (
  <div className="p-6 pb-32 space-y-6">
    <div className="text-center space-y-4 pt-4">
      <div className="w-16 h-16 bg-primary rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-primary/30">
        <Verified className="text-white" size={32} />
      </div>
      <h1 className="text-xl font-bold uppercase tracking-tight">Consultoría Aliados<br/><span className="text-primary">del Sabor</span></h1>
      <p className="text-[10px] text-slate-500 uppercase tracking-widest">"Transformamos Atención en Experiencia"</p>
    </div>

    <div className="flex justify-between items-end">
      <div>
        <h2 className="text-2xl font-bold">Plan de Acción</h2>
        <p className="text-sm text-slate-400">Seguimiento de Protocolos</p>
      </div>
      <div className="text-right">
        <span className="text-3xl font-bold text-primary">65%</span>
        <p className="text-[10px] text-slate-500 uppercase">Completado</p>
      </div>
    </div>

    <div className="w-full bg-slate-800 rounded-full h-2">
      <div className="bg-primary h-2 rounded-full shadow-[0_0_10px_rgba(6,182,212,0.5)]" style={{ width: '65%' }} />
    </div>

    <div className="flex gap-3 overflow-x-auto hide-scrollbar py-2">
      {['Todos', 'Pendientes', 'En Progreso'].map((tab, i) => (
        <button key={tab} className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap ${i === 0 ? 'bg-primary text-white' : 'bg-slate-800 text-slate-400'}`}>
          {tab}
        </button>
      ))}
    </div>

    <div className="space-y-4">
      {MOCK_TASKS.map((task) => (
        <div key={task.id} className="bg-slate-800/50 border border-white/5 rounded-2xl p-4 relative overflow-hidden">
          <div className={`absolute left-0 top-0 bottom-0 w-1 ${task.status === 'completed' ? 'bg-primary' : task.status === 'in-progress' ? 'bg-blue-500' : 'bg-slate-600'}`} />
          <div className="flex justify-between items-start mb-2">
            <div className="flex items-center gap-2">
              {task.status === 'completed' ? <CheckCircle2 className="text-primary" size={18} /> : <Circle className="text-slate-500" size={18} />}
              <h3 className="font-bold">{task.title}</h3>
            </div>
            <span className={`text-[10px] font-bold uppercase px-2 py-1 rounded ${task.status === 'completed' ? 'bg-primary/10 text-primary' : task.status === 'in-progress' ? 'bg-blue-500/10 text-blue-400' : 'bg-slate-700 text-slate-400'}`}>
              {task.status === 'completed' ? 'Completado' : task.status === 'in-progress' ? 'En Progreso' : 'Pendiente'}
            </span>
          </div>
          <p className="text-xs text-slate-400 mb-4 pl-6">{task.description}</p>
          <div className="flex justify-between items-center pl-6">
            <span className="text-[10px] text-slate-500 flex items-center gap-1">
              <Clock size={12} /> {task.time || 'Pendiente'}
            </span>
            {task.status === 'pending' ? (
              <span className="text-[10px] text-slate-600 flex items-center gap-1">
                <Lock size={12} /> Bloqueado
              </span>
            ) : (
              <button className="text-[10px] font-bold text-primary flex items-center gap-1">
                {task.status === 'completed' ? 'Ver Evidencia' : 'Subir Evidencia'}
              </button>
            )}
          </div>
        </div>
      ))}
    </div>
  </div>
);

const ExplorerScreen = ({ onSelectPartner }: { onSelectPartner: (p: Partner) => void }) => (
  <div className="p-6 pb-32 space-y-8">
    <header className="flex justify-between items-center pt-4">
      <div>
        <span className="text-[10px] font-bold text-primary uppercase tracking-widest">Medellín, CO</span>
        <h1 className="text-2xl font-bold">Mejores Aliados</h1>
      </div>
      <div className="w-10 h-10 rounded-full bg-slate-800 border border-white/10 overflow-hidden">
        <img src="https://picsum.photos/seed/profile/100/100" alt="profile" />
      </div>
    </header>

    <div className="relative h-48 rounded-3xl overflow-hidden group">
      <img src={MOCK_PARTNERS[0].image} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" alt="hero" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
      <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md border border-primary/30 px-3 py-1 rounded-full flex items-center gap-1">
        <Verified className="text-primary" size={14} />
        <span className="text-[10px] font-bold text-primary">#1 Ranking</span>
      </div>
      <div className="absolute bottom-4 left-4">
        <div className="flex items-center gap-2 mb-1">
          <div className="w-6 h-6 rounded-full bg-primary flex items-center justify-center">
            <Verified className="text-white" size={12} />
          </div>
          <h2 className="text-xl font-bold text-white">{MOCK_PARTNERS[0].name}</h2>
        </div>
        <p className="text-xs text-slate-300">{MOCK_PARTNERS[0].description}</p>
      </div>
    </div>

    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="text-lg font-bold">Categorías</h3>
        <button className="text-xs text-primary font-bold">Ver todo</button>
      </div>
      <div className="flex gap-3 overflow-x-auto hide-scrollbar">
        {['Mejor Servicio', 'Ambiente', 'Café de Autor', 'Brunch'].map((cat, i) => (
          <button key={cat} className={`px-5 py-2.5 rounded-2xl text-xs font-bold whitespace-nowrap ${i === 0 ? 'bg-primary text-white' : 'bg-slate-800 text-slate-400 border border-white/5'}`}>
            {cat}
          </button>
        ))}
      </div>
    </div>

    <div className="space-y-4">
      <h3 className="text-lg font-bold">Certificados por Aliados</h3>
      {MOCK_PARTNERS.map(partner => (
        <div 
          key={partner.id} 
          onClick={() => onSelectPartner(partner)}
          className="bg-slate-800/50 border border-white/5 rounded-3xl p-3 flex gap-4 active:scale-[0.98] transition-transform"
        >
          <div className="relative w-28 h-32 rounded-2xl overflow-hidden shrink-0">
            <img src={partner.image} className="w-full h-full object-cover" alt={partner.name} />
            <div className="absolute top-2 left-2 bg-primary/90 backdrop-blur-sm text-white text-[10px] font-bold px-2 py-0.5 rounded-lg">
              {partner.score}
            </div>
          </div>
          <div className="flex flex-col justify-between py-1 flex-1">
            <div>
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-lg leading-tight">{partner.name}</h4>
                <Verified className="text-primary" size={18} />
              </div>
              <div className="flex items-center gap-1 mb-2">
                <Star className="text-yellow-400 fill-yellow-400" size={12} />
                <span className="text-xs font-bold">{partner.rating}</span>
                <span className="text-[10px] text-slate-500">({partner.reviews} reseñas)</span>
              </div>
              <p className="text-[10px] text-slate-400 line-clamp-2">{partner.description}</p>
            </div>
            <div className="flex gap-2">
              <span className="text-[10px] px-2 py-1 rounded-lg bg-slate-700 text-slate-300">{partner.category}</span>
              <span className="text-[10px] px-2 py-1 rounded-lg bg-slate-700 text-slate-300">{partner.priceRange}</span>
            </div>
          </div>
        </div>
      ))}
    </div>

    <div className="bg-primary rounded-3xl p-6 text-center space-y-4 relative overflow-hidden">
      <div className="absolute inset-0 opacity-10 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-white via-transparent to-transparent" />
      <div className="w-12 h-12 bg-white/20 rounded-full mx-auto flex items-center justify-center backdrop-blur-md">
        <Store className="text-white" size={24} />
      </div>
      <div>
        <h3 className="text-white font-bold text-lg">¿Tienes un restaurante?</h3>
        <p className="text-white/80 text-[10px]">Transformamos tu atención en una experiencia inolvidable.</p>
      </div>
      <button className="w-full bg-white text-primary font-bold py-3 rounded-2xl shadow-xl">
        Solicitar Auditoría
      </button>
    </div>
  </div>
);

const DetailScreen = ({ partner, onBack }: { partner: Partner, onBack: () => void }) => (
  <div className="min-h-screen pb-32">
    <div className="relative h-[420px]">
      <img src={partner.image} className="w-full h-full object-cover" alt={partner.name} />
      <div className="absolute inset-0 bg-gradient-to-t from-background-dark via-background-dark/40 to-transparent" />
      
      <div className="absolute top-12 left-0 right-0 px-6 flex justify-between items-center">
        <button onClick={onBack} className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white">
          <ArrowLeft size={20} />
        </button>
        <h1 className="text-lg font-bold text-white">{partner.name}</h1>
        <button className="w-10 h-10 rounded-full glass-panel flex items-center justify-center text-white">
          <Heart size={20} />
        </button>
      </div>

      <div className="absolute bottom-6 left-6 right-6">
        <div className="glass-panel rounded-3xl p-5 space-y-4 shadow-2xl">
          <div className="flex justify-between items-start">
            <div>
              <h2 className="text-3xl font-bold text-white">{partner.name}</h2>
              <div className="flex items-center gap-1 text-slate-300 text-xs mt-1">
                <Compass size={14} /> <span>El Poblado, Medellín</span>
              </div>
            </div>
            <div className="text-right">
              <span className="text-2xl font-bold text-primary">{partner.rating}</span>
              <div className="flex text-yellow-400">
                {[1,2,3,4,5].map(i => <Star key={i} size={12} className="fill-current" />)}
              </div>
              <span className="text-[10px] text-slate-400">({partner.reviews} Reviews)</span>
            </div>
          </div>
          
          <div className="flex items-center gap-3 p-3 rounded-2xl bg-primary/10 border border-primary/20">
            <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
              <Verified className="text-primary" size={24} />
            </div>
            <div>
              <p className="text-primary font-bold text-sm">Sello Aliados del Sabor</p>
              <p className="text-primary/70 text-[10px]">Officially Certified Partner</p>
            </div>
          </div>
        </div>
      </div>
    </div>

    <div className="p-6 space-y-8">
      <div className="space-y-4">
        <div className="flex justify-between items-center">
          <h3 className="text-xl font-bold">Service Rating</h3>
          <button className="text-primary text-xs font-bold">Ver detalles</button>
        </div>
        <div className="space-y-4">
          {[
            { label: 'Speed', value: partner.metrics.speed, icon: Clock },
            { label: 'Friendliness', value: partner.metrics.friendliness, icon: Smile },
            { label: 'Vibe & Atmosphere', value: partner.metrics.vibe, icon: TrendingUp },
          ].map((m) => (
            <div key={m.label} className="bg-slate-800/50 border border-white/5 p-4 rounded-2xl space-y-2">
              <div className="flex justify-between items-center">
                <div className="flex items-center gap-2 text-slate-400">
                  <m.icon size={18} />
                  <span className="text-sm font-medium">{m.label}</span>
                </div>
                <span className="font-bold">{m.value}/10</span>
              </div>
              <div className="w-full bg-slate-700 rounded-full h-2">
                <div className="bg-primary h-2 rounded-full" style={{ width: `${m.value * 10}%` }} />
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h3 className="text-xl font-bold">Reseñas de Clientes</h3>
        <div className="space-y-4">
          {MOCK_REVIEWS.map(review => (
            <div key={review.id} className="bg-slate-800/50 border border-white/5 p-4 rounded-2xl space-y-3">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <img src={review.avatar} className="w-10 h-10 rounded-full" alt={review.user} />
                  <div>
                    <p className="font-bold text-sm">{review.user}</p>
                    <p className="text-[10px] text-slate-500">{review.date}</p>
                  </div>
                </div>
                <div className="flex text-yellow-400">
                  {[...Array(review.rating)].map((_, i) => <Star key={i} size={10} className="fill-current" />)}
                </div>
              </div>
              <p className="text-xs text-slate-300 leading-relaxed">{review.comment}</p>
            </div>
          ))}
        </div>
        <button className="w-full py-3 border border-primary/30 rounded-2xl text-primary text-sm font-bold">
          Leer las {partner.reviews} reseñas
        </button>
      </div>
    </div>

    <div className="fixed bottom-24 right-6 z-40">
      <button className="bg-primary text-white px-6 py-4 rounded-full shadow-2xl shadow-primary/30 flex items-center gap-2 font-bold active:scale-95 transition-transform">
        <ClipboardList size={20} /> Report Experience
      </button>
    </div>
  </div>
);

// --- Main App ---

export default function App() {
  const [screen, setScreen] = useState<Screen>('welcome');
  const [selectedPartner, setSelectedPartner] = useState<Partner | null>(null);

  const handleSelectPartner = (p: Partner) => {
    setSelectedPartner(p);
    setScreen('detail');
  };

  const renderScreen = () => {
    switch (screen) {
      case 'welcome':
        return <WelcomeScreen onSelect={(role) => setScreen(role === 'business' ? 'dashboard' : 'explorer')} />;
      case 'dashboard':
        return <DashboardScreen />;
      case 'tasks':
        return <TasksScreen />;
      case 'explorer':
        return <ExplorerScreen onSelectPartner={handleSelectPartner} />;
      case 'detail':
        return selectedPartner ? <DetailScreen partner={selectedPartner} onBack={() => setScreen('explorer')} /> : null;
      default:
        return <DashboardScreen />;
    }
  };

  return (
    <div className="max-w-md mx-auto min-h-screen bg-background-dark relative overflow-x-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={screen + (selectedPartner?.id || '')}
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -20 }}
          transition={{ duration: 0.3, ease: 'easeOut' }}
        >
          {renderScreen()}
        </motion.div>
      </AnimatePresence>

      {screen !== 'welcome' && screen !== 'detail' && (
        <BottomNav active={screen} onChange={setScreen} />
      )}
    </div>
  );
}

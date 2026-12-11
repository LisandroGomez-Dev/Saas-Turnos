import React, { useEffect, useState } from 'react';
import { InteractiveShowcase } from './InteractiveShowcase';
import { ArchitectureSection } from './ArchitectureSection';
import { Reveal } from './Reveal';
import {
  ArrowUpRightIcon,
  CalendarClockIcon,
  CopyCheckIcon,
  GitHubMarkIcon,
  LayersStackIcon,
  LinkShareIcon,
  LockKeyIcon,
  ShieldCheckIcon,
  WalletMetricIcon,
} from './LandingIcons';

interface LandingViewProps {
  onOpenPublicDemo: () => void;
  onOpenAdminDemo: () => void;
}

const NAV_LINKS = [
  { href: '#producto', label: 'Producto' },
  { href: '#arquitectura', label: 'Arquitectura' },
  { href: '#demo', label: 'Probar en vivo' },
];

export const LandingView: React.FC<LandingViewProps> = ({
  onOpenPublicDemo,
  onOpenAdminDemo,
}) => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [pinCopied, setPinCopied] = useState(false);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const handleCopyPin = async () => {
    try {
      await navigator.clipboard.writeText('1234');
      setPinCopied(true);
      window.setTimeout(() => setPinCopied(false), 1800);
    } catch {
      setPinCopied(true);
      window.setTimeout(() => setPinCopied(false), 1800);
    }
  };

  return (
    <div className="min-h-[100dvh] bg-[#F7F8FA] text-[#0B1220] font-sans selection:bg-[#00685f] selection:text-white relative overflow-x-clip">
      {/* Subtle fixed film-grain texture */}
      <div className="landing-grain" aria-hidden="true" />

      {/* Floating Fluid Island Navbar */}
      <header className="fixed top-0 left-0 right-0 z-30 pt-4 sm:pt-5 px-4 pointer-events-none">
        <div className="max-w-3xl mx-auto pointer-events-auto">
          <nav
            aria-label="Navegación principal"
            className="rounded-full bg-white/80 backdrop-blur-xl ring-1 ring-slate-900/[0.08] shadow-[0_12px_32px_-16px_rgba(11,18,32,0.18)] pl-4 pr-2 py-2 flex items-center justify-between gap-4"
          >
            <a href="#top" className="flex items-center gap-2.5 shrink-0">
              <span className="w-8 h-8 rounded-full bg-[#00685f] text-white flex items-center justify-center font-display font-bold text-sm">
                ST
              </span>
              <span className="font-display font-bold text-sm tracking-tight text-slate-950">
                SaaS Turnos
              </span>
            </a>

            <div className="hidden md:flex items-center gap-1">
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-600 hover:text-slate-950 hover:bg-slate-900/[0.04] transition-colors duration-150"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onOpenPublicDemo}
                className="btn-island hidden sm:inline-flex items-center gap-2.5 rounded-full bg-slate-950 text-white pl-4 pr-1.5 py-1.5 text-xs font-semibold transition-transform duration-150 ease-expo-out active:scale-[0.97] cursor-pointer"
              >
                <span>Probar demo</span>
                <span className="btn-island-icon w-6 h-6 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-expo-out">
                  <ArrowUpRightIcon className="w-3.5 h-3.5" />
                </span>
              </button>

              {/* Morphing Hamburger Button */}
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
                className="md:hidden w-9 h-9 rounded-full bg-slate-900/[0.05] flex items-center justify-center relative transition-transform duration-150 active:scale-[0.95] cursor-pointer"
              >
                <span
                  className={`absolute w-4 h-[1.5px] bg-slate-900 rounded-full transition-transform duration-300 ease-drawer ${
                    menuOpen ? 'rotate-45 translate-y-0' : '-translate-y-1'
                  }`}
                />
                <span
                  className={`absolute w-4 h-[1.5px] bg-slate-900 rounded-full transition-transform duration-300 ease-drawer ${
                    menuOpen ? '-rotate-45 translate-y-0' : 'translate-y-1'
                  }`}
                />
              </button>
            </div>
          </nav>
        </div>
      </header>

      {/* Full-Screen Glass Mobile Menu Overlay with Staggered Reveal */}
      <div
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-20 md:hidden bg-white/90 backdrop-blur-2xl flex flex-col justify-center px-6 transition-opacity duration-300 ease-drawer ${
          menuOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
      >
        <div className="space-y-4">
          {NAV_LINKS.map((link, idx) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMenuOpen(false)}
              style={{ transitionDelay: menuOpen ? `${idx * 65}ms` : '0ms' }}
              className={`block font-display text-3xl font-bold text-slate-950 tracking-tight transition-transform transition-opacity duration-500 ease-drawer ${
                menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
              }`}
            >
              {link.label}
            </a>
          ))}
          <div
            style={{ transitionDelay: menuOpen ? '220ms' : '0ms' }}
            className={`pt-6 flex flex-col gap-3 transition-transform transition-opacity duration-500 ease-drawer ${
              menuOpen ? 'translate-y-0 opacity-100' : 'translate-y-8 opacity-0'
            }`}
          >
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenPublicDemo();
              }}
              className="w-full rounded-full bg-slate-950 text-white py-3.5 px-6 text-sm font-semibold active:scale-[0.98]"
            >
              Probar turnero paciente
            </button>
            <button
              type="button"
              onClick={() => {
                setMenuOpen(false);
                onOpenAdminDemo();
              }}
              className="w-full rounded-full bg-[#00685f] text-white py-3.5 px-6 text-sm font-semibold active:scale-[0.98]"
            >
              Abrir panel admin (PIN 1234)
            </button>
          </div>
        </div>
      </div>

      {/* HERO — Editorial Split */}
      <main id="top">
        <section className="min-h-[100dvh] flex items-center pt-28 pb-20 sm:pt-32 sm:pb-24 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left Editorial Column */}
            <div className="lg:col-span-6 space-y-8">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white ring-1 ring-slate-900/[0.08] shadow-xs text-xs font-medium text-slate-700">
                <span className="w-2 h-2 rounded-full bg-emerald-500" />
                <span>Demo full-stack en vivo · Java 21 + React 18</span>
              </div>

              <div className="space-y-5">
                <h1 className="font-display text-4xl sm:text-6xl font-extrabold tracking-[-0.035em] text-slate-950 leading-[1.03]">
                  Reservas con seña previa y control de caja real
                </h1>
                <p className="text-base sm:text-lg text-slate-600 leading-relaxed max-w-[54ch]">
                  Turnero online para consultorios, clínicas y negocios de servicios. Asegura cada horario con Mercado Pago, libera turnos impagos a los 10 minutos y consolida cada cobro en tiempo real.
                </p>
              </div>

              {/* Dual Button-in-Button CTAs */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5">
                <button
                  type="button"
                  onClick={onOpenPublicDemo}
                  className="btn-island inline-flex items-center justify-between sm:justify-start gap-4 rounded-full bg-[#00685f] text-white pl-6 pr-2 py-2.5 text-sm font-semibold shadow-[0_14px_30px_-12px_rgba(0,104,95,0.55)] transition-transform duration-150 ease-expo-out active:scale-[0.97] cursor-pointer"
                >
                  <span>Probar turnero en vivo</span>
                  <span className="btn-island-icon w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-expo-out">
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </span>
                </button>

                <button
                  type="button"
                  onClick={onOpenAdminDemo}
                  className="btn-island inline-flex items-center justify-between sm:justify-start gap-4 rounded-full bg-white text-slate-950 ring-1 ring-slate-900/10 pl-6 pr-2 py-2.5 text-sm font-semibold shadow-xs transition-transform duration-150 ease-expo-out active:scale-[0.97] cursor-pointer"
                >
                  <span>Panel admin (PIN 1234)</span>
                  <span className="btn-island-icon w-9 h-9 rounded-full bg-slate-950/5 flex items-center justify-center transition-transform duration-300 ease-expo-out">
                    <LockKeyIcon className="w-4 h-4 text-slate-800" />
                  </span>
                </button>
              </div>

              {/* Grounded Spec Strip */}
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-slate-500">
                <span className="font-mono">Spring Boot 3.3.5</span>
                <span className="font-mono">PostgreSQL 16</span>
                <span className="font-mono">Mercado Pago HMAC</span>
                <a
                  href="https://github.com/LisandroGomez-Dev/Saas-Turnos"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 text-slate-800 font-semibold hover:text-[#00685f] transition-colors"
                >
                  <GitHubMarkIcon className="w-3.5 h-3.5" />
                  <span>Código en GitHub</span>
                </a>
              </div>
            </div>

            {/* Right Interactive Showcase */}
            <div className="lg:col-span-6">
              <InteractiveShowcase
                onOpenPublicDemo={onOpenPublicDemo}
                onOpenAdminDemo={onOpenAdminDemo}
              />
            </div>
          </div>
        </section>

        {/* SECTION 2 — Asymmetrical Bento Grid (Double-Bezel Architecture) */}
        <section id="producto" className="py-24 sm:py-36 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <div className="max-w-2xl space-y-4 mb-14">
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-slate-950 leading-[1.06]">
                  Diseñado para eliminar el ausentismo de raíz
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  Un turno vacío cuesta horas de profesional que no se recuperan. El flujo completo une reserva autogestionable, seña digital y liquidación de caja sin planillas sueltas.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              {/* Bento Card 1 — Large (col-span-7) */}
              <Reveal className="md:col-span-7">
                <div className="h-full rounded-[2rem] p-2 bg-slate-900/[0.035] ring-1 ring-slate-900/[0.07]">
                  <div className="h-full rounded-[calc(2rem-0.5rem)] bg-white p-7 sm:p-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_40px_-24px_rgba(11,18,32,0.12)] flex flex-col justify-between gap-8">
                    <div className="space-y-4">
                      <div className="w-11 h-11 rounded-2xl bg-sky-50 text-[#0077cc] flex items-center justify-center ring-1 ring-sky-200/70">
                        <CalendarClockIcon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-slate-950 tracking-tight">
                        Seña obligatoria y timer automático de 10 minutos
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed max-w-[52ch]">
                        El cliente elige servicio y horario y asegura su turno con Mercado Pago Checkout Pro. Si abandona el pago, un scheduler libera el slot automáticamente a los 10 minutos para que otro paciente pueda tomarlo.
                      </p>
                    </div>

                    <div className="grid grid-cols-3 gap-3 pt-4 border-t border-slate-100">
                      <div>
                        <span className="font-mono text-lg font-semibold text-slate-950">10 min</span>
                        <span className="block text-xs text-slate-500 mt-0.5">Retención automática</span>
                      </div>
                      <div>
                        <span className="font-mono text-lg font-semibold text-[#0077cc]">MP Pro</span>
                        <span className="block text-xs text-slate-500 mt-0.5">Seña online validada</span>
                      </div>
                      <div>
                        <span className="font-mono text-lg font-semibold text-[#00685f]">100%</span>
                        <span className="block text-xs text-slate-500 mt-0.5">Retención ante no-show</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Bento Card 2 — Compact (col-span-5) */}
              <Reveal className="md:col-span-5" delayMs={70}>
                <div className="h-full rounded-[2rem] p-2 bg-slate-900/[0.035] ring-1 ring-slate-900/[0.07]">
                  <div className="h-full rounded-[calc(2rem-0.5rem)] bg-white p-7 sm:p-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_40px_-24px_rgba(11,18,32,0.12)] flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="w-11 h-11 rounded-2xl bg-emerald-50 text-[#00685f] flex items-center justify-center ring-1 ring-emerald-200/70">
                        <LayersStackIcon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-slate-950 tracking-tight">
                        Empaquetado inteligente de horarios
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Calcula disponibilidad real por duración del servicio y profesional asignado, evitando huecos muertos imposibles de llenar en la agenda diaria.
                      </p>
                    </div>
                    <div className="rounded-2xl bg-slate-50 p-3.5 ring-1 ring-slate-200/70 font-mono text-xs text-slate-700">
                      GET /public/negocios/&#123;slug&#125;/disponibilidad
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Bento Card 3 — Compact (col-span-5) */}
              <Reveal className="md:col-span-5" delayMs={100}>
                <div className="h-full rounded-[2rem] p-2 bg-slate-900/[0.035] ring-1 ring-slate-900/[0.07]">
                  <div className="h-full rounded-[calc(2rem-0.5rem)] bg-white p-7 sm:p-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_40px_-24px_rgba(11,18,32,0.12)] flex flex-col justify-between gap-6">
                    <div className="space-y-4">
                      <div className="w-11 h-11 rounded-2xl bg-slate-100 text-slate-900 flex items-center justify-center ring-1 ring-slate-200/80">
                        <LinkShareIcon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-slate-950 tracking-tight">
                        Enlace público listo para Instagram y WhatsApp
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Cada negocio comparte su portal mobile-first sin registro previo. Al confirmar, el cliente recibe su código de reserva y acceso directo a WhatsApp con el mensaje prearmado.
                      </p>
                    </div>
                    <div className="flex items-center gap-2 text-xs font-medium text-[#00685f]">
                      <ShieldCheckIcon className="w-4 h-4" />
                      <span>PWA instalable para el equipo en mostrador</span>
                    </div>
                  </div>
                </div>
              </Reveal>

              {/* Bento Card 4 — Large (col-span-7) */}
              <Reveal className="md:col-span-7" delayMs={140}>
                <div className="h-full rounded-[2rem] p-2 bg-slate-900/[0.035] ring-1 ring-slate-900/[0.07]">
                  <div className="h-full rounded-[calc(2rem-0.5rem)] bg-[#0B1220] text-white p-7 sm:p-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_20px_48px_-24px_rgba(11,18,32,0.45)] flex flex-col justify-between gap-8">
                    <div className="space-y-4">
                      <div className="w-11 h-11 rounded-2xl bg-white/10 text-emerald-300 flex items-center justify-center ring-1 ring-white/10">
                        <WalletMetricIcon className="w-5 h-5" />
                      </div>
                      <h3 className="font-display text-2xl font-bold text-white tracking-tight">
                        Control de Caja financiero en tiempo real
                      </h3>
                      <p className="text-sm text-slate-300 leading-relaxed max-w-[54ch]">
                        Separa señas acreditadas por Mercado Pago, saldos cobrados en mostrador por medio de pago y dinero salvado por ausentes. Incluye ranking de servicios más rentables y aporte por profesional.
                      </p>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-white/10 text-xs">
                      <div className="rounded-xl bg-white/[0.05] p-3">
                        <span className="text-slate-400 block">Caja real</span>
                        <span className="font-mono text-white font-semibold mt-1 block">Señas + Saldos</span>
                      </div>
                      <div className="rounded-xl bg-white/[0.05] p-3">
                        <span className="text-slate-400 block">Dinero salvado</span>
                        <span className="font-mono text-emerald-300 font-semibold mt-1 block">No-shows</span>
                      </div>
                      <div className="rounded-xl bg-white/[0.05] p-3">
                        <span className="text-slate-400 block">Medios</span>
                        <span className="font-mono text-white font-semibold mt-1 block">4 estrategias</span>
                      </div>
                      <div className="rounded-xl bg-white/[0.05] p-3">
                        <span className="text-slate-400 block">Equipo</span>
                        <span className="font-mono text-white font-semibold mt-1 block">% por prof.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </section>

        {/* SECTION 3 — Architecture & Engineering Deep Dive */}
        <ArchitectureSection />

        {/* SECTION 4 — Guided Live Demo Launchpad */}
        <section id="demo" className="py-24 sm:py-36 px-4 sm:px-6">
          <div className="max-w-6xl mx-auto">
            <Reveal>
              <div className="max-w-2xl space-y-4 mb-12">
                <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-slate-950 leading-[1.06]">
                  Probá el sistema completo en un minuto
                </h2>
                <p className="text-base text-slate-600 leading-relaxed">
                  La instancia está desplegada con el caso real de Consultorio Odontológico Sonrisa Plena. Podés recorrer ambos lados del producto sin crear cuenta.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* Role 1: Patient */}
              <Reveal>
                <div className="h-full rounded-[2rem] p-2 bg-slate-900/[0.035] ring-1 ring-slate-900/[0.07]">
                  <div className="h-full rounded-[calc(2rem-0.5rem)] bg-white p-7 sm:p-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_40px_-24px_rgba(11,18,32,0.12)] flex flex-col justify-between gap-8">
                    <div className="space-y-3">
                      <span className="font-mono text-xs text-[#00685f] font-medium">
                        01 · Vista Paciente
                      </span>
                      <h3 className="font-display text-2xl font-bold text-slate-950 tracking-tight">
                        Turnero Público & Pago Sandbox
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Elegí un tratamiento odontológico, seleccioná fecha y horario disponible y simulá la acreditación de la seña de Mercado Pago para obtener tu comprobante.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={onOpenPublicDemo}
                      className="btn-island w-full sm:w-max inline-flex items-center justify-between gap-5 rounded-full bg-[#00685f] text-white pl-6 pr-2 py-2.5 text-sm font-semibold transition-transform duration-150 ease-expo-out active:scale-[0.97] cursor-pointer"
                    >
                      <span>Abrir turnero paciente</span>
                      <span className="btn-island-icon w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-expo-out">
                        <ArrowUpRightIcon className="w-4 h-4" />
                      </span>
                    </button>
                  </div>
                </div>
              </Reveal>

              {/* Role 2: Admin */}
              <Reveal delayMs={80}>
                <div className="h-full rounded-[2rem] p-2 bg-slate-900/[0.035] ring-1 ring-slate-900/[0.07]">
                  <div className="h-full rounded-[calc(2rem-0.5rem)] bg-white p-7 sm:p-9 shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_18px_40px_-24px_rgba(11,18,32,0.12)] flex flex-col justify-between gap-8">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-slate-600 font-medium">
                          02 · Vista Profesional
                        </span>
                        <button
                          type="button"
                          onClick={handleCopyPin}
                          className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-slate-100 hover:bg-slate-200 text-xs font-mono font-semibold text-slate-800 transition-colors duration-150 active:scale-[0.97] cursor-pointer"
                        >
                          <span>PIN: 1234</span>
                          <CopyCheckIcon className="w-3.5 h-3.5 text-[#00685f]" copied={pinCopied} />
                        </button>
                      </div>
                      <h3 className="font-display text-2xl font-bold text-slate-950 tracking-tight">
                        Agenda Multi-Profesional & Caja
                      </h3>
                      <p className="text-sm text-slate-600 leading-relaxed">
                        Ingresá con el PIN <span className="font-mono font-semibold text-slate-900">1234</span> para liquidar turnos en mostrador, marcar ausentes con retención de seña y auditar las métricas de caja.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={onOpenAdminDemo}
                      className="btn-island w-full sm:w-max inline-flex items-center justify-between gap-5 rounded-full bg-slate-950 text-white pl-6 pr-2 py-2.5 text-sm font-semibold transition-transform duration-150 ease-expo-out active:scale-[0.97] cursor-pointer"
                    >
                      <span>Entrar al panel admin</span>
                      <span className="btn-island-icon w-9 h-9 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-expo-out">
                        <LockKeyIcon className="w-4 h-4" />
                      </span>
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>

            <Reveal delayMs={120}>
              <p className="mt-6 text-xs text-slate-500 leading-relaxed max-w-3xl">
                Nota técnica: el backend Spring Boot corre en el tier gratuito de Render con PostgreSQL en Supabase. Si la instancia estaba en reposo, la primera petición puede demorar entre 30 y 50 segundos; mientras despierta, la app ofrece una vista previa local instantánea.
              </p>
            </Reveal>
          </div>
        </section>
      </main>

      {/* Architectural Footer */}
      <footer className="border-t border-slate-900/[0.08] bg-white py-12 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="w-6 h-6 rounded-full bg-[#00685f] text-white inline-flex items-center justify-center font-display font-bold text-[11px]">
                ST
              </span>
              <span className="font-display font-bold text-sm text-slate-950">
                SaaS Turnos & Control de Caja
              </span>
            </div>
            <p className="text-xs text-slate-500">
              Desarrollado por Lisandro Gómez · Portfolio de arquitectura Full-Stack.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600">
            <a
              href="https://github.com/LisandroGomez-Dev/Saas-Turnos"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-950 transition-colors"
            >
              GitHub
            </a>
            <a
              href="https://saas-turnos-backend.onrender.com/swagger-ui.html"
              target="_blank"
              rel="noreferrer"
              className="hover:text-slate-950 transition-colors"
            >
              Swagger API
            </a>
            <button
              type="button"
              onClick={onOpenPublicDemo}
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              Turnero demo
            </button>
            <button
              type="button"
              onClick={onOpenAdminDemo}
              className="hover:text-slate-950 transition-colors cursor-pointer"
            >
              Panel admin
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
};

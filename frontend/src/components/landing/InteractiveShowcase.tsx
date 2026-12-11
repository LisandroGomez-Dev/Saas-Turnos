import React, { useEffect, useState } from 'react';
import { ArrowUpRightIcon, ShieldCheckIcon } from './LandingIcons';

interface InteractiveShowcaseProps {
  onOpenPublicDemo: () => void;
  onOpenAdminDemo: () => void;
}

type PreviewTab = 'turnero' | 'caja' | 'estados';
type CajaRange = 'hoy' | 'semana' | 'mes';
type TurnoState = 'PENDIENTE_PAGO' | 'SENADO' | 'ATENDIDO' | 'AUSENTE' | 'EXPIRADO';

const SLOTS = [
  { time: '09:30', taken: true },
  { time: '10:15', taken: false },
  { time: '11:00', taken: false },
  { time: '11:45', taken: false },
  { time: '14:30', taken: true },
  { time: '15:15', taken: false },
];

const CAJA_DATA: Record<
  CajaRange,
  {
    cajaReal: string;
    senasMp: string;
    dineroSalvado: string;
    ausentismo: string;
    metodos: { label: string; amount: string; pct: number; color: string }[];
  }
> = {
  hoy: {
    cajaReal: '$245.000',
    senasMp: '$75.000',
    dineroSalvado: '$20.000',
    ausentismo: '4,2%',
    metodos: [
      { label: 'Transferencia (0% com.)', amount: '$105.000', pct: 43, color: 'bg-[#00685f]' },
      { label: 'Mercado Pago Señas', amount: '$75.000', pct: 31, color: 'bg-[#0077cc]' },
      { label: 'Efectivo en mostrador', amount: '$45.000', pct: 18, color: 'bg-slate-800' },
      { label: 'Tarjeta POS', amount: '$20.000', pct: 8, color: 'bg-amber-600' },
    ],
  },
  semana: {
    cajaReal: '$1.380.000',
    senasMp: '$420.000',
    dineroSalvado: '$85.000',
    ausentismo: '3,8%',
    metodos: [
      { label: 'Transferencia (0% com.)', amount: '$540.000', pct: 39, color: 'bg-[#00685f]' },
      { label: 'Mercado Pago Señas', amount: '$420.000', pct: 30, color: 'bg-[#0077cc]' },
      { label: 'Efectivo en mostrador', amount: '$265.000', pct: 19, color: 'bg-slate-800' },
      { label: 'Tarjeta POS', amount: '$155.000', pct: 12, color: 'bg-amber-600' },
    ],
  },
  mes: {
    cajaReal: '$5.640.000',
    senasMp: '$1.710.000',
    dineroSalvado: '$340.000',
    ausentismo: '3,1%',
    metodos: [
      { label: 'Transferencia (0% com.)', amount: '$2.210.000', pct: 39, color: 'bg-[#00685f]' },
      { label: 'Mercado Pago Señas', amount: '$1.710.000', pct: 30, color: 'bg-[#0077cc]' },
      { label: 'Efectivo en mostrador', amount: '$1.090.000', pct: 19, color: 'bg-slate-800' },
      { label: 'Tarjeta POS', amount: '$630.000', pct: 12, color: 'bg-amber-600' },
    ],
  },
};

const STATE_TRANSITIONS: Record<TurnoState, { next: TurnoState[]; note: string; badge: string }> = {
  PENDIENTE_PAGO: {
    next: ['SENADO', 'EXPIRADO'],
    note: 'Slot retenido 10 min. Espera webhook HMAC-SHA256 de Mercado Pago.',
    badge: 'bg-amber-50 text-amber-800 ring-amber-200',
  },
  SENADO: {
    next: ['ATENDIDO', 'AUSENTE'],
    note: 'Seña acreditada ($10.000). El horario está garantizado y protegido.',
    badge: 'bg-sky-50 text-sky-800 ring-sky-200',
  },
  ATENDIDO: {
    next: [],
    note: 'Estado terminal. Saldo liquidado vía EstrategiaCobroSaldo; auditoría bloqueada.',
    badge: 'bg-emerald-50 text-emerald-800 ring-emerald-200',
  },
  AUSENTE: {
    next: [],
    note: 'Estado terminal. Seña de $10.000 retenida automáticamente como Dinero Salvado.',
    badge: 'bg-rose-50 text-rose-800 ring-rose-200',
  },
  EXPIRADO: {
    next: [],
    note: 'Scheduler liberó el horario tras 10 min sin pago para otro cliente.',
    badge: 'bg-slate-100 text-slate-700 ring-slate-200',
  },
};

export const InteractiveShowcase: React.FC<InteractiveShowcaseProps> = ({
  onOpenPublicDemo,
  onOpenAdminDemo,
}) => {
  const [activeTab, setActiveTab] = useState<PreviewTab>('turnero');
  const [selectedSlot, setSelectedSlot] = useState<string>('10:15');
  const [secondsLeft, setSecondsLeft] = useState<number>(582); // 09:42
  const [cajaRange, setCajaRange] = useState<CajaRange>('semana');
  const [turnoState, setTurnoState] = useState<TurnoState>('PENDIENTE_PAGO');
  const [conflictTriggered, setConflictTriggered] = useState<boolean>(false);

  useEffect(() => {
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 1 ? prev - 1 : 600));
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');
  const currentCaja = CAJA_DATA[cajaRange];
  const currentStateMeta = STATE_TRANSITIONS[turnoState];

  return (
    <div className="w-full">
      {/* Double-Bezel Outer Shell */}
      <div className="rounded-[2rem] p-2 bg-slate-900/[0.04] ring-1 ring-slate-900/[0.08]">
        {/* Concentric Inner Core */}
        <div className="rounded-[calc(2rem-0.5rem)] bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_28px_60px_-30px_rgba(11,18,32,0.18)] overflow-hidden">
          {/* Top Machined Bar with Interactive Switcher */}
          <div className="px-4 sm:px-5 py-3.5 border-b border-slate-100 flex flex-wrap items-center justify-between gap-3 bg-slate-50/70">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-[#00685f]" />
              <span className="font-mono text-[11px] font-medium text-slate-600">
                saas-turnos-six.vercel.app
              </span>
            </div>

            <div
              role="tablist"
              aria-label="Vistas interactivas del sistema"
              className="inline-flex items-center p-1 rounded-full bg-slate-200/70"
            >
              {(
                [
                  { id: 'turnero', label: 'Turnero' },
                  { id: 'caja', label: 'Control de Caja' },
                  { id: 'estados', label: 'Estados & 409' },
                ] as const
              ).map((tab) => {
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveTab(tab.id)}
                    className={`px-3 py-1 rounded-full text-xs font-semibold transition-colors duration-200 ease-expo-out active:scale-[0.97] cursor-pointer ${
                      isActive
                        ? 'bg-white text-slate-950 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900'
                    }`}
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Body */}
          <div className="p-5 sm:p-6 min-h-[390px] flex flex-col justify-between">
            {activeTab === 'turnero' && (
              <div className="space-y-5">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium text-[#00685f]">
                      Consultorio Odontológico Sonrisa Plena
                    </p>
                    <h3 className="font-display text-lg font-bold text-slate-950 tracking-tight mt-0.5">
                      Limpieza Dental con Ultrasonido
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      45 min · Dra. Valentina Gómez · Total $35.000
                    </p>
                  </div>
                  <div className="px-2.5 py-1.5 rounded-xl bg-amber-50 ring-1 ring-amber-200/80 text-right shrink-0">
                    <span className="block text-[10px] font-medium text-amber-800">
                      Reserva retenida
                    </span>
                    <span className="font-mono text-sm font-semibold text-amber-950 tabular-nums">
                      {mins}:{secs}
                    </span>
                  </div>
                </div>

                {/* Slot Picker */}
                <div>
                  <div className="flex items-center justify-between text-xs text-slate-500 mb-2.5">
                    <span>Horarios empaquetados sin tiempos muertos</span>
                    <span className="font-mono text-[11px] text-slate-400">@Version lock</span>
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    {SLOTS.map((slot) => {
                      const isSelected = selectedSlot === slot.time;
                      return (
                        <button
                          key={slot.time}
                          type="button"
                          disabled={slot.taken}
                          onClick={() => {
                            setSelectedSlot(slot.time);
                            setSecondsLeft(600);
                          }}
                          className={`py-2.5 px-3 rounded-xl font-mono text-xs font-medium transition-transform transition-colors duration-150 ease-expo-out ${
                            slot.taken
                              ? 'bg-slate-100 text-slate-400 line-through cursor-not-allowed'
                              : isSelected
                              ? 'bg-[#00685f] text-white shadow-sm active:scale-[0.97] cursor-pointer'
                              : 'bg-slate-50 text-slate-800 ring-1 ring-slate-200/80 hover:bg-slate-100 active:scale-[0.97] cursor-pointer'
                          }`}
                        >
                          {slot.time}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Mercado Pago Deposit Summary */}
                <div className="rounded-2xl p-4 bg-slate-50 ring-1 ring-slate-200/70 space-y-2.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Seña obligatoria (Mercado Pago)</span>
                    <span className="font-mono font-semibold text-[#0077cc]">$10.000</span>
                  </div>
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-600">Saldo en mostrador el día del turno</span>
                    <span className="font-mono font-semibold text-slate-900">$25.000</span>
                  </div>
                  <div className="pt-2 border-t border-slate-200/70 flex items-center justify-between gap-2">
                    <span className="text-[11px] text-slate-500">
                      Si no se abona en 10 min, el slot {selectedSlot} se libera solo.
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={onOpenPublicDemo}
                  className="btn-island w-full rounded-full bg-slate-950 text-white pl-5 pr-2 py-2 flex items-center justify-between text-xs font-semibold transition-transform duration-150 ease-expo-out active:scale-[0.98] cursor-pointer"
                >
                  <span>Probar reserva real con horario {selectedSlot}</span>
                  <span className="btn-island-icon w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-expo-out">
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </span>
                </button>
              </div>
            )}

            {activeTab === 'caja' && (
              <div className="space-y-5">
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="text-xs font-medium text-[#00685f]">Panel financiero en vivo</p>
                    <h3 className="font-display text-lg font-bold text-slate-950 tracking-tight">
                      Control de Caja Real
                    </h3>
                  </div>
                  <div className="inline-flex rounded-full bg-slate-100 p-0.5">
                    {(['hoy', 'semana', 'mes'] as const).map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setCajaRange(r)}
                        className={`px-2.5 py-1 rounded-full text-[11px] font-semibold capitalize transition-colors duration-150 cursor-pointer ${
                          cajaRange === r
                            ? 'bg-white text-slate-950 shadow-xs'
                            : 'text-slate-500 hover:text-slate-800'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                {/* 3 KPI Strip */}
                <div className="grid grid-cols-3 gap-2.5">
                  <div className="rounded-2xl p-3 bg-slate-50 ring-1 ring-slate-200/70">
                    <span className="block text-[11px] text-slate-500">Caja cobrada</span>
                    <span className="font-mono text-sm sm:text-base font-semibold text-slate-950 mt-1 block">
                      {currentCaja.cajaReal}
                    </span>
                  </div>
                  <div className="rounded-2xl p-3 bg-sky-50/70 ring-1 ring-sky-200/70">
                    <span className="block text-[11px] text-sky-800">Señas MP</span>
                    <span className="font-mono text-sm sm:text-base font-semibold text-sky-950 mt-1 block">
                      {currentCaja.senasMp}
                    </span>
                  </div>
                  <div className="rounded-2xl p-3 bg-emerald-50/70 ring-1 ring-emerald-200/70">
                    <span className="block text-[11px] text-emerald-800">Salvado no-show</span>
                    <span className="font-mono text-sm sm:text-base font-semibold text-emerald-950 mt-1 block">
                      {currentCaja.dineroSalvado}
                    </span>
                  </div>
                </div>

                {/* Strategy Payment Breakdown */}
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between text-xs text-slate-500">
                    <span>Desglose por EstrategiaCobroSaldo</span>
                    <span className="font-mono text-[11px] text-emerald-700">
                      Ausentismo {currentCaja.ausentismo}
                    </span>
                  </div>
                  {currentCaja.metodos.map((m) => (
                    <div key={m.label} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="text-slate-700 font-medium">{m.label}</span>
                        <span className="font-mono text-slate-900 font-medium">{m.amount}</span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-slate-100 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${m.color} transition-all duration-500 ease-expo-out`}
                          style={{ width: `${m.pct}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={onOpenAdminDemo}
                  className="btn-island w-full rounded-full bg-[#00685f] text-white pl-5 pr-2 py-2 flex items-center justify-between text-xs font-semibold transition-transform duration-150 ease-expo-out active:scale-[0.98] cursor-pointer"
                >
                  <span>Abrir panel Control de Caja (PIN 1234)</span>
                  <span className="btn-island-icon w-8 h-8 rounded-full bg-white/15 flex items-center justify-center transition-transform duration-300 ease-expo-out">
                    <ArrowUpRightIcon className="w-4 h-4" />
                  </span>
                </button>
              </div>
            )}

            {activeTab === 'estados' && (
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-xs font-medium text-[#00685f]">
                      Dominio rico · Java 21
                    </p>
                    <h3 className="font-display text-lg font-bold text-slate-950 tracking-tight">
                      Máquina de Estados & Lock
                    </h3>
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setTurnoState('PENDIENTE_PAGO');
                      setConflictTriggered(false);
                    }}
                    className="text-xs font-semibold text-slate-500 hover:text-slate-900 underline cursor-pointer"
                  >
                    Reiniciar
                  </button>
                </div>

                {/* Current State Card */}
                <div className="rounded-2xl p-4 bg-slate-50 ring-1 ring-slate-200/80 space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs text-slate-500">Estado actual del turno</span>
                    <span
                      className={`px-2.5 py-1 rounded-full font-mono text-[11px] font-semibold ring-1 ${currentStateMeta.badge}`}
                    >
                      {turnoState}
                    </span>
                  </div>
                  <p className="text-xs text-slate-700 leading-relaxed">{currentStateMeta.note}</p>

                  {currentStateMeta.next.length > 0 ? (
                    <div className="flex flex-wrap gap-2 pt-1">
                      {currentStateMeta.next.map((nextState) => (
                        <button
                          key={nextState}
                          type="button"
                          onClick={() => setTurnoState(nextState)}
                          className="px-3 py-1.5 rounded-full bg-white text-slate-900 ring-1 ring-slate-300/80 hover:bg-slate-950 hover:text-white text-xs font-mono font-medium transition-colors duration-150 active:scale-[0.97] cursor-pointer"
                        >
                          Transicionar a {nextState}
                        </button>
                      ))}
                    </div>
                  ) : (
                    <div className="text-[11px] font-mono text-slate-500 pt-1">
                      Transiciones adicionales bloqueadas por invariante de dominio.
                    </div>
                  )}
                </div>

                {/* Concurrency Simulator */}
                <div className="rounded-2xl p-4 bg-slate-950 text-slate-100 space-y-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <ShieldCheckIcon className="w-4 h-4 text-emerald-400" />
                      <span className="text-xs font-semibold">
                        Bloqueo optimista (@Version)
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setConflictTriggered((prev) => !prev)}
                      className="px-2.5 py-1 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-mono font-medium transition-colors duration-150 active:scale-[0.97] cursor-pointer"
                    >
                      {conflictTriggered ? 'Limpiar' : 'Simular colisión'}
                    </button>
                  </div>
                  {conflictTriggered ? (
                    <p className="font-mono text-[11px] text-amber-300 leading-relaxed">
                      HTTP 409 Conflict — Dos pacientes pidieron 10:15 a la vez. La transacción B fue rechazada y la UI refrescó los horarios libres.
                    </p>
                  ) : (
                    <p className="text-xs text-slate-400 leading-relaxed">
                      Probá qué ocurre cuando dos reservas concurrentes compiten por el mismo profesional y horario.
                    </p>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

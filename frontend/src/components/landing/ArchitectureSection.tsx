import React, { useState } from 'react';
import { Reveal } from './Reveal';
import { ArrowUpRightIcon, TerminalCodeIcon } from './LandingIcons';

interface PatternItem {
  id: string;
  label: string;
  packagePath: string;
  title: string;
  summary: string;
  invariants: string[];
  code: string;
}

const PATTERNS: PatternItem[] = [
  {
    id: 'strategy',
    label: 'Strategy · Cobros',
    packagePath: 'application/strategy/ProcesadorCobroContext.java',
    title: 'Liquidación polimórfica de saldos en O(1)',
    summary:
      'Cada medio de pago en mostrador encapsula sus reglas de comisión y acreditación neta a caja, sin condicionales anidados en el servicio.',
    invariants: [
      'EfectivoCobroStrategy y TransferenciaCobroStrategy acreditan 100% neto.',
      'TarjetaCobroStrategy y MercadoPagoMostradorCobroStrategy descuentan arancel POS/QR.',
      'Despacho inyectado en Spring mediante mapa de estrategias en tiempo constante.',
    ],
    code: `public interface EstrategiaCobroSaldo {
    ResultadoCobro calcularYProcesarCobro(Turno turno, BigDecimal saldo);
}

// Despacho O(1) en ProcesadorCobroContext
EstrategiaCobroSaldo estrategia = estrategias.get(metodoPago);
return estrategia.calcularYProcesarCobro(turno, turno.calcularSaldoPendiente());`,
  },
  {
    id: 'state',
    label: 'State · Ciclo de vida',
    packagePath: 'domain/model/Turno.java',
    title: 'Máquina de estados finita y dominio encapsulado',
    summary:
      'Los setters son privados: el turno solo cambia de estado mediante métodos semánticos que validan cada transición permitida.',
    invariants: [
      '7 estados protegidos: PENDIENTE_PAGO, CONFIRMADO, SENADO, ATENDIDO, AUSENTE, CANCELADO y EXPIRADO.',
      'Impide cancelar o marcar ausente un turno ya atendido, preservando la auditoría de caja.',
      'Factory Methods dedicados (crearReservaWebPublica y crearTurnoManualMostrador).',
    ],
    code: `// Solo transiciones válidas dentro del agregado Turno
public void completarAtencion(MetodoPago metodo, BigDecimal netoCobrado) {
    this.estado.validarTransicion(EstadoTurno.ATENDIDO);
    this.estado = EstadoTurno.ATENDIDO;
    this.montoSaldoCobrado = netoCobrado;
}`,
  },
  {
    id: 'concurrency',
    label: 'Optimistic Lock · 409',
    packagePath: 'infrastructure/repository/ProfesionalRepository.java',
    title: 'Prevención real de doble reserva concurrente',
    summary:
      'Bloqueo optimista forzado con @Version sobre la entidad del profesional para resolver colisiones de reservas en el mismo milisegundo.',
    invariants: [
      'Si dos usuarios confirman el mismo horario simultáneamente, la segunda transacción falla limpiamente.',
      'GlobalExceptionHandler traduce OptimisticLockingFailureException a HTTP 409 Conflict.',
      'El frontend captura el 409, muestra aviso amigable y recarga los slots disponibles.',
    ],
    code: `@Lock(LockModeType.OPTIMISTIC_FORCE_INCREMENT)
@Query("SELECT p FROM Profesional p WHERE p.id = :id")
Optional<Profesional> findByIdWithOptimisticLock(@Param("id") Long id);

// GlobalExceptionHandler -> HTTP 409 Conflict con recarga de grilla`,
  },
  {
    id: 'webhook',
    label: 'Webhook · HMAC-SHA256',
    packagePath: 'infrastructure/security/MercadoPagoSignatureValidator.java',
    title: 'Webhooks idempotentes y firma en tiempo constante',
    summary:
      'Cada notificación de Mercado Pago se valida criptográficamente antes de acreditar la seña y se registra de forma idempotente por mp_payment_id.',
    invariants: [
      'Extrae ts y v1 de la cabecera x-signature y rechaza desfases mayores a 5 minutos (anti-replay).',
      'Compara el digest HMAC-SHA256 con MessageDigest.isEqual (anti-timing attack).',
      'Notificaciones duplicadas responden 200 OK sin duplicar asientos financieros.',
    ],
    code: `boolean firmaValida = MessageDigest.isEqual(
    expectedHash.getBytes(StandardCharsets.UTF_8),
    receivedV1.getBytes(StandardCharsets.UTF_8)
);
if (!firmaValida || isReplayWindowExpired(ts)) {
    throw new WebhookSignatureException("Firma HMAC inválida o expirada");
}`,
  },
];

export const ArchitectureSection: React.FC = () => {
  const [activeId, setActiveId] = useState<string>(PATTERNS[0].id);
  const current = PATTERNS.find((p) => p.id === activeId) || PATTERNS[0];

  return (
    <section id="arquitectura" className="py-24 sm:py-36 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <Reveal>
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
            <div className="max-w-2xl space-y-4">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900/[0.05] text-slate-700 text-xs font-medium">
                <TerminalCodeIcon className="w-3.5 h-3.5 text-[#00685f]" />
                <span>Clean Architecture · Domain-Driven Design</span>
              </div>
              <h2 className="font-display text-3xl sm:text-5xl font-bold tracking-[-0.03em] text-slate-950 leading-[1.06]">
                Ingeniería pensada para resistir dinero real y concurrencia
              </h2>
              <p className="text-base text-slate-600 leading-relaxed max-w-xl">
                Backend en Java 21 con Spring Boot 3.3.5, PostgreSQL 16 y migraciones Flyway. Cada decisión de diseño protege la consistencia de la agenda y la caja.
              </p>
            </div>

            <a
              href="https://saas-turnos-backend.onrender.com/swagger-ui.html"
              target="_blank"
              rel="noreferrer"
              className="btn-island self-start lg:self-auto inline-flex items-center gap-3 rounded-full bg-white text-slate-900 ring-1 ring-slate-900/10 pl-5 pr-2 py-2 text-xs font-semibold shadow-sm transition-transform duration-150 ease-expo-out active:scale-[0.97]"
            >
              <span>Explorar API en Swagger UI</span>
              <span className="btn-island-icon w-8 h-8 rounded-full bg-slate-950/5 flex items-center justify-center transition-transform duration-300 ease-expo-out">
                <ArrowUpRightIcon className="w-4 h-4 text-slate-900" />
              </span>
            </a>
          </div>
        </Reveal>

        <Reveal delayMs={80}>
          {/* Double-Bezel Outer Frame */}
          <div className="rounded-[2rem] p-2 bg-slate-900/[0.04] ring-1 ring-slate-900/[0.07]">
            <div className="rounded-[calc(2rem-0.5rem)] bg-white shadow-[inset_0_1px_0_rgba(255,255,255,0.9),0_24px_48px_-28px_rgba(11,18,32,0.14)] overflow-hidden">
              {/* Pattern Selector Rail */}
              <div className="p-3 sm:p-4 border-b border-slate-100 bg-slate-50/70 flex flex-wrap gap-2">
                {PATTERNS.map((item) => {
                  const isActive = item.id === activeId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveId(item.id)}
                      className={`px-4 py-2 rounded-full text-xs font-semibold transition-colors duration-200 ease-expo-out active:scale-[0.97] cursor-pointer ${
                        isActive
                          ? 'bg-slate-950 text-white shadow-sm'
                          : 'bg-white text-slate-600 ring-1 ring-slate-200/80 hover:text-slate-950'
                      }`}
                    >
                      {item.label}
                    </button>
                  );
                })}
              </div>

              {/* Split Content */}
              <div className="grid grid-cols-1 lg:grid-cols-12">
                {/* Left Explanation */}
                <div className="lg:col-span-5 p-6 sm:p-8 flex flex-col justify-between gap-6 border-b lg:border-b-0 lg:border-r border-slate-100">
                  <div className="space-y-4">
                    <span className="font-mono text-[11px] text-[#00685f] block break-all">
                      {current.packagePath}
                    </span>
                    <h3 className="font-display text-2xl font-bold text-slate-950 tracking-tight leading-snug">
                      {current.title}
                    </h3>
                    <p className="text-sm text-slate-600 leading-relaxed">{current.summary}</p>
                  </div>

                  <ul className="space-y-2.5 pt-2">
                    {current.invariants.map((inv) => (
                      <li key={inv} className="flex items-start gap-2.5 text-xs text-slate-700 leading-relaxed">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00685f] mt-1.5 shrink-0" />
                        <span>{inv}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Right Code Specimen */}
                <div className="lg:col-span-7 bg-[#0B1220] text-slate-100 p-6 sm:p-8 flex flex-col justify-between gap-6">
                  <div className="flex items-center justify-between text-[11px] font-mono text-slate-400">
                    <span>com.saasturnos.backend</span>
                    <span>Java 21 · Spring Boot 3.3.5</span>
                  </div>
                  <pre className="font-mono text-xs sm:text-[13px] leading-relaxed text-slate-200 overflow-x-auto">
                    <code>{current.code}</code>
                  </pre>
                  <div className="pt-4 border-t border-white/10 flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-400">
                    <span className="px-2.5 py-1 rounded-full bg-white/5 text-slate-300">PostgreSQL 16</span>
                    <span className="px-2.5 py-1 rounded-full bg-white/5 text-slate-300">Flyway</span>
                    <span className="px-2.5 py-1 rounded-full bg-white/5 text-slate-300">HikariCP</span>
                    <span className="px-2.5 py-1 rounded-full bg-white/5 text-slate-300">React 18 + TS 5.6</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

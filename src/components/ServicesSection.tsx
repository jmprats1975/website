import { ArrowRight, Check } from 'lucide-react';
import { LIVE_VIDEOS, SERVICES, type ServiceItem } from '../data/eibzData';
import { buildPageHref, type ServiceKey } from '../utils/cubeLogic';

interface ServicesSectionProps {
  activeService: ServiceKey;
  onSelectService: (key: ServiceKey) => void;
  onRequestArea?: (area: string) => void;
}

function ServiceSpotlightMedia({ service }: { service: ServiceItem }) {
  if (service.videoUrl) {
    return (
      <div className="h-full min-h-[260px] rounded-xl overflow-hidden border border-slate-200 bg-[#141A26] flex flex-col">
        <div className="flex-1 min-h-[220px]">
          <video
            key={service.videoUrl}
            src={`${service.videoUrl}#t=0.5`}
            controls
            playsInline
            preload="metadata"
            className="w-full h-full object-cover"
          >
            <source src={service.videoUrl} type="video/mp4" />
            Tu navegador no soporta la reproducción de vídeo HTML5.
          </video>
        </div>
        <div className="px-4 py-3 bg-[#141A26] border-t border-white/10 flex items-center justify-between gap-2 text-xs text-slate-300">
          <span>{service.deliverableNote}</span>
        </div>
      </div>
    );
  }

  if (service.key === 'redaccion') {
    return (
      <div className="h-full min-h-[280px] rounded-xl bg-[#141A26] text-white p-6 sm:p-8 flex flex-col justify-between">
        <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
          <span>CLARIDAD VERBAL</span>
          <span className="text-[#69A7E6]">ANTES / DESPUÉS</span>
        </div>

        <div className="my-6 space-y-4">
          <div className="p-4 rounded-lg bg-white/5 border border-white/10 space-y-1.5">
            <span className="font-mono text-[11px] text-slate-400">TEXTO GENÉRICO (FRICCIÓN)</span>
            <p className="text-sm text-slate-400 line-through decoration-[#E52534]/80">
              «Ofrecemos soluciones integrales innovadoras adaptadas a cada necesidad desde 2004.»
            </p>
          </div>
          <div className="p-4 rounded-lg bg-[#3674B5]/20 border border-[#3674B5]/60 space-y-1.5">
            <span className="font-mono text-[11px] text-[#93C5FD]">COPY e-IBZ (CONVERSIÓN)</span>
            <p className="text-sm text-white font-medium">
              «Ordenamos tu web, tus textos y tus redes en Ibiza para que el cliente confíe en ti
              en 50 milisegundos.»
            </p>
          </div>
        </div>

        <p className="text-xs text-slate-300 border-t border-white/10 pt-4">
          {service.deliverableNote}
        </p>
      </div>
    );
  }

  return (
    <div className="h-full min-h-[280px] rounded-xl bg-[#141A26] text-white p-6 sm:p-8 flex flex-col justify-between">
      <div className="flex items-center justify-between text-xs text-slate-400 font-mono">
        <span>FLUJO IA HUMANO-CÉNTRICO</span>
        <span className="text-[#F27D24]">CRITERIO + VELOCIDAD</span>
      </div>

      <div className="my-6 grid grid-cols-3 gap-3 items-stretch">
        {[
          { step: '01', title: 'Tu tono', desc: 'Guía real de voz y ejemplos propios', accent: '#3674B5' },
          { step: '02', title: 'Flujo IA', desc: 'Borradores, guiones y propuestas en minutos', accent: '#F27D24' },
          { step: '03', title: 'Revisión', desc: 'Criterio humano antes de publicar', accent: '#38A852' },
        ].map((node) => (
          <div
            key={node.step}
            className="p-3.5 rounded-lg bg-white/5 border border-white/10 flex flex-col justify-between gap-2"
          >
            <span className="font-mono text-xs font-semibold" style={{ color: node.accent }}>
              {node.step}
            </span>
            <div>
              <span className="block text-sm font-semibold text-white">{node.title}</span>
              <span className="block text-xs text-slate-400 mt-1 leading-snug">{node.desc}</span>
            </div>
          </div>
        ))}
      </div>

      <p className="text-xs text-slate-300 border-t border-white/10 pt-4">
        {service.deliverableNote}
      </p>
    </div>
  );
}

export function ServicesSection({
  activeService,
  onSelectService,
  onRequestArea,
}: ServicesSectionProps) {
  const current = SERVICES.find((s) => s.key === activeService) ?? SERVICES[0];

  return (
    <section id="servicios" className="py-14 lg:py-20 bg-white border-b border-slate-200/90">
      <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-12">
        {/* Section Header */}
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-center">
          <div className="lg:col-span-6 min-w-0">
            <picture className="block rounded-2xl overflow-hidden border border-slate-200/90 shadow-sm bg-[#F8F9FB]">
              <source srcSet="/especialidades-identidad-digital.webp" type="image/webp" />
              <img
                src="/especialidades-identidad-digital.jpg"
                alt="e-ibz Identidad Digital: textos en la diana, redes sociales que brillan, imagen, voz y valor, e IA en tu negocio"
                width={1024}
                height={576}
                decoding="async"
                fetchPriority="high"
                className="w-full h-auto block"
              />
            </picture>
          </div>
          <div className="lg:col-span-6 space-y-4 min-w-0">
            <p className="text-sm font-medium text-[#475266] flex items-center gap-2">
              <span className="font-semibold text-[#28466E]">Especialidades</span>
              <span aria-hidden="true">·</span>
              <span>Cuatro caras de una misma estrategia</span>
            </p>
            <h1 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#141A26] text-balance leading-[1.22]">
              <span className="bg-[#FFC82C] text-[#141A26] px-2.5 py-0.5 rounded-lg box-decoration-clone">
                Identidad Digital
              </span>{" "}
              reconocible, coherente y ordenada. Así proyectas una{" "}
              <span className="bg-[#3674B5]/20 text-[#28466E] px-2.5 py-0.5 rounded-lg box-decoration-clone">
                Imagen Positiva
              </span>{" "}
              y generas{" "}
              <span className="bg-[#3674B5]/20 text-[#28466E] px-2.5 py-0.5 rounded-lg box-decoration-clone">
                Confianza
              </span>
              .
            </h1>
            <p className="text-base sm:text-lg text-[#475266] leading-relaxed text-pretty">
              Página Web + Redes Sociales + Vídeos: tres piezas que en segundos te dan autoridad o
              te pasan factura.
            </p>
          </div>
        </div>

        {/* Clean Segmented Interactive Service Tabs */}
        <div className="space-y-6">
          <div className="flex justify-center">
          <div
            role="tablist"
            aria-label="Especialidades de e-ibz"
            className="grid grid-cols-2 sm:inline-flex sm:flex-wrap gap-1.5 p-1.5 rounded-xl bg-slate-100 border border-slate-200/80 w-full sm:w-auto"
          >
            {SERVICES.map((service) => {
              const isSelected = service.key === current.key;
              return (
                <button
                  key={service.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onSelectService(service.key)}
                  className={`inline-flex items-center justify-center sm:justify-start gap-2 px-3 sm:px-4 py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all duration-150 whitespace-nowrap min-w-0 cursor-pointer ${
                    isSelected
                      ? 'bg-white text-[#141A26] shadow-sm'
                      : 'text-[#475266] hover:text-[#141A26]'
                  }`}
                >
                  <span
                    className="w-2 h-2 rounded-[2px] shrink-0"
                    style={{ backgroundColor: service.accentHex }}
                    aria-hidden="true"
                  />
                  <span className="truncate">
                    {service.index}. {service.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>
          </div>

          {/* Active Service Spotlight */}
          <div
            role="tabpanel"
            aria-label={current.shortLabel}
            className="rounded-2xl border border-slate-200 bg-[#F8F9FB] p-6 sm:p-10 grid lg:grid-cols-12 gap-8 lg:gap-10 items-stretch"
          >
            <div className="lg:col-span-7 min-w-0 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <p className="text-sm font-semibold text-[#475266] flex items-center gap-2">
                  <span className="font-mono" style={{ color: current.accentHex }}>
                    {current.index}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>{current.shortLabel}</span>
                </p>
                <h3 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#141A26] text-balance">
                  {current.title}
                </h3>
                <p className="text-base text-[#475266] leading-relaxed">{current.description}</p>

                <ul className="space-y-3 pt-2">
                  {current.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-3 text-sm sm:text-base text-[#141A26]"
                    >
                      <span
                        className="mt-1 w-5 h-5 rounded-md flex items-center justify-center shrink-0 text-white"
                        style={{ backgroundColor: current.accentHex }}
                        aria-hidden="true"
                      >
                        <Check className="w-3.5 h-3.5 stroke-[2.5]" />
                      </span>
                      <span className="leading-relaxed">{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-2">
                <a
                  href={buildPageHref('contacto', { area: current.contactArea })}
                  onClick={() => onRequestArea?.(current.contactArea)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#28466E] hover:text-[#141A26] transition-colors group"
                >
                  <span>Solicitar diagnóstico de {current.shortLabel}</span>
                  <ArrowRight
                    className="w-4 h-4 group-hover:translate-x-0.5 transition-transform"
                    aria-hidden="true"
                  />
                </a>
              </div>
            </div>

            <div className="lg:col-span-5 min-w-0">
              <ServiceSpotlightMedia service={current} />
            </div>
          </div>
        </div>

        {/* 4 Pillar Summary Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 pt-2">
          {SERVICES.map((service) => {
            const isSelected = service.key === current.key;
            return (
              <button
                key={service.key}
                type="button"
                onClick={() => onSelectService(service.key)}
                className={`text-left rounded-xl border p-6 transition-all duration-150 cursor-pointer flex flex-col justify-between gap-4 ${
                  isSelected
                    ? 'border-[#28466E] bg-white shadow-sm'
                    : 'border-slate-200/90 bg-white hover:border-slate-300'
                }`}
              >
                <div className="flex items-center justify-between gap-4">
                  <span className="font-mono text-xs font-semibold text-[#475266] tabular-nums">
                    {service.index} · {service.faceLabel}
                  </span>
                  <span
                    className="w-2.5 h-2.5 rounded-[2px]"
                    style={{ backgroundColor: service.accentHex }}
                    aria-hidden="true"
                  />
                </div>
                <div className="space-y-1.5">
                  <h3 className="font-display text-lg font-bold text-[#141A26]">
                    {service.shortLabel}
                  </h3>
                  <p className="text-sm text-[#475266] leading-relaxed">{service.summary}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* 3-Column Real Video & Verbal Clarity Gallery */}
        <div className="grid md:grid-cols-3 gap-6 pt-2 items-stretch">
          <figure className="rounded-xl border border-slate-200 bg-[#F8F9FB] overflow-hidden flex flex-col">
            <div className="aspect-video bg-[#141A26]">
              <video
                src={`${LIVE_VIDEOS.oratoria}#t=0.5`}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              >
                <source src={LIVE_VIDEOS.oratoria} type="video/mp4" />
              </video>
            </div>
            <figcaption className="p-4 flex items-center justify-between gap-2 text-sm font-semibold text-[#141A26]">
              <span>01 · Oratoria en escenario y cámara</span>
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#E52534] shrink-0" aria-hidden="true" />
            </figcaption>
          </figure>

          <figure className="rounded-xl border border-slate-200 bg-[#F8F9FB] overflow-hidden flex flex-col">
            <div className="aspect-video bg-[#141A26]">
              <video
                src={`${LIVE_VIDEOS.redes}#t=0.5`}
                controls
                playsInline
                preload="metadata"
                className="w-full h-full object-cover"
              >
                <source src={LIVE_VIDEOS.redes} type="video/mp4" />
              </video>
            </div>
            <figcaption className="p-4 flex items-center justify-between gap-2 text-sm font-semibold text-[#141A26]">
              <span>02 · Redes sociales con estrategia</span>
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#38A852] shrink-0" aria-hidden="true" />
            </figcaption>
          </figure>

          <figure className="rounded-xl border border-slate-200 bg-[#F8F9FB] overflow-hidden flex flex-col">
            <div className="aspect-video bg-[#141A26]">
              <video
                src={`${LIVE_VIDEOS.textos}#t=0.5`}
                controls
                playsInline
                loading="lazy"
                width={1280}
                height={720}
                preload="metadata"
                className="w-full h-full object-cover"
              >
                <source src={LIVE_VIDEOS.textos} type="video/mp4" />
              </video>
            </div>
            <figcaption className="p-4 flex items-center justify-between gap-2 text-sm font-semibold text-[#141A26]">
              <span>03 · Copywriting y claridad verbal</span>
              <span className="w-2.5 h-2.5 rounded-[2px] bg-[#3674B5] shrink-0" aria-hidden="true" />
            </figcaption>
          </figure>
        </div>
      </div>
    </section>
  );
}
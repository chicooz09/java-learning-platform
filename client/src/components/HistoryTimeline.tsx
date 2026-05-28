/**
 * History Timeline Component
 * 
 * Design Philosophy: Modernismo Corporativo Refinado
 * - Vertical timeline with elegant dividers
 * - Hover effects with color transitions
 * - Responsive layout that adapts to mobile
 */

interface TimelineEvent {
  year: string;
  tag: string;
  title: string;
  description: string;
}

const TIMELINE_EVENTS: TimelineEvent[] = [
  {
    year: '1991',
    tag: 'Origem',
    title: 'O Projeto Oak nasce em segredo',
    description: 'James Gosling, Mike Sheridan e Patrick Naughton iniciam o Green Project dentro da Sun Microsystems com o objetivo de criar uma linguagem para dispositivos eletrônicos inteligentes. A linguagem foi batizada inicialmente de Oak, em referência ao carvalho na janela do escritório de Gosling.',
  },
  {
    year: '1995',
    tag: 'Lançamento',
    title: 'Java 1.0 e a web interativa',
    description: 'A Sun apresenta o Java ao mundo. Os Applets tornaram páginas web dinâmicas, e o slogan "Write Once, Run Anywhere" definiu a filosofia portável da linguagem. Duke, o mascote, faz sua primeira aparição.',
  },
  {
    year: '1998',
    tag: 'Java 2',
    title: 'Três edições, um ecossistema',
    description: 'O Java se divide em J2SE (desktop e servidor), J2EE (empresarial com EJBs e Servlets) e J2ME (dispositivos móveis). Nasce o Java Community Process (JCP), tornando a evolução da linguagem mais participativa.',
  },
  {
    year: '2006',
    tag: 'Open Source',
    title: 'Java se torna software livre',
    description: 'A Sun libera o Java sob a GPL. Nasce o OpenJDK, a implementação open source que hoje é a base de praticamente todas as distribuições Java — AdoptOpenJDK, Amazon Corretto, Temurin e outras.',
  },
  {
    year: '2010',
    tag: 'Oracle',
    title: 'Aquisição e novos rumos',
    description: 'A Oracle Corporation adquire a Sun Microsystems por aproximadamente US$ 7,4 bilhões. O Java permanece a linguagem dominante em ambientes corporativos, mas a relação com a comunidade open source torna-se mais complexa.',
  },
  {
    year: '2017',
    tag: 'Nova era',
    title: 'Releases a cada seis meses',
    description: 'A Oracle anuncia um novo ritmo de evolução: releases a cada 6 meses com versões LTS (Long-Term Support) a cada 2–3 anos. O Java 8 foi o último da era antiga; o Java 11, o primeiro LTS do novo ciclo.',
  },
];

export default function HistoryTimeline() {
  return (
    <section id="historia" className="py-20 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-5 h-px bg-[#5A5248]" />
            <span className="text-xs font-semibold tracking-widest text-[#5A5248] uppercase">
              <span className="text-[#D4A574]">01</span> História
            </span>
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-[#1F3A5F] mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            A jornada de<br />
            <span className="italic text-[#D4A574]">trinta anos.</span>
          </h2>
          <p className="text-lg text-[#5A5248] font-light max-w-2xl">
            De um projeto secreto para televisores interativos até a linguagem que sustenta bancos, governos e startups ao redor do mundo.
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-0">
          {TIMELINE_EVENTS.map((event, index) => (
            <div
              key={event.year}
              className="group relative pb-12 transition-all duration-300"
            >
              {/* Timeline Item */}
              <div className="flex gap-8">
                {/* Year Column */}
                <div className="flex flex-col items-end w-24 flex-shrink-0">
                  <div className="text-3xl font-light text-[#5A5248] group-hover:text-[#D4A574] transition-colors duration-300" style={{ fontFamily: "'Playfair Display', serif" }}>
                    {event.year}
                  </div>
                </div>

                {/* Timeline Line and Dot */}
                <div className="flex flex-col items-center">
                  <div className="w-2 h-2 rounded-full bg-[#D4A574] ring-4 ring-white border-2 border-[#D4A574] group-hover:scale-125 transition-transform duration-300" />
                  {index < TIMELINE_EVENTS.length - 1 && (
                    <div className="w-px h-24 bg-gradient-to-b from-[#E8E4DC] to-transparent mt-2" />
                  )}
                </div>

                {/* Content */}
                <div className="flex-1 pb-4">
                  <span className="inline-block text-xs font-semibold tracking-widest text-[#D4A574] uppercase mb-2">
                    {event.tag}
                  </span>
                  <h3
                    className="text-2xl font-semibold text-[#1F3A5F] mb-2"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {event.title}
                  </h3>
                  <p className="text-base text-[#5A5248] font-light leading-relaxed">
                    {event.description}
                  </p>
                </div>
              </div>

              {/* Divider */}
              {index < TIMELINE_EVENTS.length - 1 && (
                <div className="absolute left-0 right-0 bottom-0 h-px bg-gradient-to-r from-transparent via-[#E8E4DC] to-transparent" />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Hero Section Component
 * 
 * Design Philosophy: Modernismo Corporativo Refinado
 * - Full-width hero with background image
 * - Asymmetric layout with text on left, stats on right
 * - Clear call-to-action buttons with hover effects
 * - Responsive design that stacks on mobile
 */

const HERO_BG = 'https://d2xsxph8kpxj0f.cloudfront.net/310419663030413140/euxTUnbReTWZAB4BYcbJyF/java-hero-background-HMqnkbakmeGSHLvaXYkywS.webp';

export default function Hero() {
  return (
    <section className="relative pt-32 pb-16 md:pt-40 md:pb-24 overflow-hidden">
      {/* Background Image */}
      <div
        className="absolute inset-0 z-0"
        style={{
          backgroundImage: `url(${HERO_BG})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />
      {/* Overlay */}
      <div className="absolute inset-0 bg-white/70 z-0" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          {/* Left Content */}
          <div className="space-y-8">
            {/* Eyebrow */}
            <div className="flex items-center gap-3">
              <div className="w-7 h-px bg-[#D4A574]" />
              <span className="text-xs font-semibold tracking-widest text-[#D4A574] uppercase">
                Plataforma de Aprendizado
              </span>
            </div>

            {/* Main Heading */}
            <h1
              className="text-5xl md:text-6xl font-bold leading-tight text-[#1F3A5F]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              Write once,<br />
              run <span className="italic text-[#D4A574]">anywhere.</span>
            </h1>

            {/* Description */}
            <p className="text-lg text-[#5A5248] leading-relaxed max-w-md font-light">
              Do surgimento em 1995 até os microserviços modernos — uma jornada completa pela linguagem que definiu a computação empresarial.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <a
                href="#historia"
                className="px-6 py-3 bg-[#1F3A5F] text-white font-medium rounded-lg hover:bg-[#2C4A7F] transition-all duration-200 hover:shadow-lg hover:scale-105"
              >
                Explorar
              </a>
              <a
                href="#materiais"
                className="px-6 py-3 border-2 border-[#D4A574] text-[#1F3A5F] font-medium rounded-lg hover:bg-[#D4A574] hover:text-white transition-all duration-200"
              >
                Ver Materiais
              </a>
            </div>
          </div>

          {/* Right Stats */}
          <div className="space-y-6">
            {/* Stats Grid */}
            <div className="grid grid-cols-2 gap-4">
              <div className="bg-white rounded-xl p-6 border border-[#E8E4DC] shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-light text-[#1F3A5F]" style={{ fontFamily: "'Playfair Display', serif" }}>
                  3<span className="text-[#D4A574]">B+</span>
                </div>
                <p className="text-xs text-[#5A5248] mt-2 font-light">dispositivos rodando Java</p>
              </div>
              <div className="bg-white rounded-xl p-6 border border-[#E8E4DC] shadow-sm hover:shadow-md transition-shadow">
                <div className="text-4xl font-light text-[#1F3A5F]" style={{ fontFamily: "'Playfair Display', serif" }}>
                  <span className="text-[#D4A574]">JDK</span> 21
                </div>
                <p className="text-xs text-[#5A5248] mt-2 font-light">versão LTS atual</p>
              </div>
            </div>

            {/* Quote Card */}
            <div className="bg-[#FDF6F0] border border-[#D4A574]/20 rounded-xl p-8">
              <blockquote className="text-lg italic text-[#1F3A5F] mb-4" style={{ fontFamily: "'Playfair Display', serif" }}>
                "Java é para a internet o que o sistema operacional é para o computador pessoal."
              </blockquote>
              <cite className="text-xs font-semibold tracking-widest text-[#D4A574] uppercase">
                Sun Microsystems, 1995
              </cite>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

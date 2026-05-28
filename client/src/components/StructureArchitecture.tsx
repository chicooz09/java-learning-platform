/**
 * Structure & Architecture Component
 * 
 * Design Philosophy: Modernismo Corporativo Refinado
 * - Pipeline visualization of Java architecture
 * - Numbered steps with descriptions and tags
 * - Hover effects for interactivity
 */

interface ArchitectureStep {
  number: string;
  title: string;
  description: string;
  tags: string[];
}

const ARCHITECTURE_STEPS: ArchitectureStep[] = [
  {
    number: '01',
    title: 'Compilação',
    description: 'O código-fonte Java (.java) é compilado pelo javac em bytecode (.class). Este bytecode é independente de plataforma e será executado por qualquer JVM compatível.',
    tags: ['javac', 'Bytecode', 'Compilação'],
  },
  {
    number: '02',
    title: 'Carregamento',
    description: 'O ClassLoader carrega as classes .class na memória. Existem três tipos: Bootstrap, Extension e Application. O carregamento é lazy (sob demanda) para otimizar performance.',
    tags: ['ClassLoader', 'Memória', 'Runtime'],
  },
  {
    number: '03',
    title: 'Verificação',
    description: 'O Bytecode Verifier valida o bytecode para garantir segurança. Verifica tipos, acessos de memória e integridade do código antes da execução.',
    tags: ['Segurança', 'Verificação', 'JVM'],
  },
  {
    number: '04',
    title: 'Execução',
    description: 'A JVM executa o bytecode através da Execution Engine. Pode usar interpretação pura ou compilação JIT (Just-In-Time) para otimizar código quente.',
    tags: ['JIT', 'Execution', 'Performance'],
  },
  {
    number: '05',
    title: 'Gerenciamento de Memória',
    description: 'O Garbage Collector gerencia automaticamente a memória, liberando objetos não referenciados. Diferentes algoritmos (G1GC, ZGC, Shenandoah) para diferentes necessidades.',
    tags: ['GC', 'Heap', 'Memory'],
  },
];

export default function StructureArchitecture() {
  return (
    <section id="estrutura" className="py-20 md:py-32 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-5 h-px bg-[#5A5248]" />
            <span className="text-xs font-semibold tracking-widest text-[#5A5248] uppercase">
              <span className="text-[#D4A574]">03</span> Estrutura
            </span>
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-[#1F3A5F] mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Como Java<br />
            <span className="italic text-[#D4A574]">realmente funciona.</span>
          </h2>
          <p className="text-lg text-[#5A5248] font-light max-w-2xl">
            Entenda a arquitetura interna da JVM e como seu código é transformado em execução eficiente.
          </p>
        </div>

        {/* Pipeline */}
        <div className="space-y-0">
          {ARCHITECTURE_STEPS.map((step, index) => (
            <div
              key={step.number}
              className="group border-b border-[#E8E4DC] py-8 px-6 hover:bg-[#F8F7F4] transition-colors duration-200 cursor-pointer last:border-b-0"
            >
              <div className="flex gap-8 items-start">
                {/* Number */}
                <div className="flex-shrink-0 w-20">
                  <div
                    className="text-5xl font-light text-[#E8E4DC] group-hover:text-[#D4A574] transition-colors duration-200"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {step.number}
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 min-w-0">
                  <h3
                    className="text-2xl font-semibold text-[#1F3A5F] mb-2 group-hover:text-[#D4A574] transition-colors duration-200"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {step.title}
                  </h3>
                  <p className="text-base text-[#5A5248] font-light leading-relaxed mb-4">
                    {step.description}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2">
                    {step.tags.map((tag) => (
                      <span
                        key={tag}
                        className="inline-block text-xs font-mono px-3 py-1 rounded-full bg-[#F8F7F4] text-[#5A5248] border border-[#E8E4DC] group-hover:border-[#D4A574] group-hover:text-[#D4A574] transition-all duration-200"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/**
 * Resources Component
 * 
 * Design Philosophy: Modernismo Corporativo Refinado\n * - Grid of resource cards with categories
 * - Hover effects and smooth transitions
 * - Professional typography and spacing
 */

interface ResourceCard {
  category: string;
  title: string;
  description: string;
  badge: string;
}

const RESOURCES: ResourceCard[] = [
  {
    category: 'Frameworks',
    title: 'Spring Boot',
    description: 'Framework mais popular para desenvolvimento de aplicações Java. Simplifica configuração e deployment com convenções sensatas.',
    badge: 'Backend',
  },
  {
    category: 'Frameworks',
    title: 'Hibernate',
    description: 'ORM (Object-Relational Mapping) que abstrai a complexidade de bancos de dados relacionais. Padrão de facto para persistência.',
    badge: 'Persistência',
  },
  {
    category: 'Frameworks',
    title: 'Jakarta EE',
    description: 'Especificação empresarial que define padrões para desenvolvimento de aplicações distribuídas, web services e messaging.',
    badge: 'Empresarial',
  },
  {
    category: 'Ferramentas',
    title: 'Maven',
    description: 'Gerenciador de dependências e build. Define estrutura de projeto e automatiza compilação, testes e deployment.',
    badge: 'Build',
  },
  {
    category: 'Ferramentas',
    title: 'Gradle',
    description: 'Build system moderno baseado em Groovy/Kotlin. Mais flexível que Maven com melhor performance em builds incrementais.',
    badge: 'Build',
  },
  {
    category: 'Ferramentas',
    title: 'Docker',
    description: 'Containerização de aplicações Java. Garante que sua aplicação rode identicamente em qualquer ambiente.',
    badge: 'DevOps',
  },
  {
    category: 'Bibliotecas',
    title: 'Apache Commons',
    description: 'Coleção de bibliotecas reutilizáveis para tarefas comuns: strings, collections, I/O, criptografia.',
    badge: 'Utilitários',
  },
  {
    category: 'Bibliotecas',
    title: 'Guava',
    description: 'Biblioteca do Google com utilitários para collections, caching, functional programming e muito mais.',
    badge: 'Utilitários',
  },
  {
    category: 'Bibliotecas',
    title: 'SLF4J + Logback',
    description: 'Logging profissional. SLF4J é a fachada, Logback é a implementação mais eficiente e flexível.',
    badge: 'Logging',
  },
];

export default function Resources() {
  const categories = Array.from(new Set(RESOURCES.map(r => r.category)));

  return (
    <section id="conexoes" className="py-20 md:py-32 bg-[#F8F7F4]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-5 h-px bg-[#5A5248]" />
            <span className="text-xs font-semibold tracking-widest text-[#5A5248] uppercase">
              <span className="text-[#D4A574]">04</span> Ecossistema
            </span>
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-[#1F3A5F] mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Ferramentas e<br />
            <span className="italic text-[#D4A574]">Frameworks.</span>
          </h2>
          <p className="text-lg text-[#5A5248] font-light max-w-2xl">
            O ecossistema Java é vasto. Conheça os frameworks, bibliotecas e ferramentas que definem a plataforma moderna.
          </p>
        </div>

        {/* Resources by Category */}
        {categories.map((category) => (
          <div key={category} className="mb-16">
            <h3
              className="text-2xl font-semibold text-[#1F3A5F] mb-6 pb-3 border-b border-[#E8E4DC]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {category}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {RESOURCES.filter(r => r.category === category).map((resource) => (
                <div
                  key={resource.title}
                  className="bg-white rounded-xl p-6 border border-[#E8E4DC] hover:border-[#D4A574] hover:shadow-md transition-all duration-200 group"
                >
                  <p className="text-xs font-semibold tracking-widest text-[#5A5248] uppercase mb-3">
                    {resource.category}
                  </p>
                  <h4
                    className="text-xl font-semibold text-[#1F3A5F] mb-2 group-hover:text-[#D4A574] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {resource.title}
                  </h4>
                  <p className="text-sm text-[#5A5248] font-light leading-relaxed mb-4">
                    {resource.description}
                  </p>
                  <span className="inline-block text-xs font-mono px-3 py-1 rounded-full bg-[#FDF6F0] text-[#D4A574] border border-[#D4A574]/20">
                    {resource.badge}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

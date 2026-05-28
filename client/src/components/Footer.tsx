/**
 * Footer Component
 * 
 * Design Philosophy: Modernismo Corporativo Refinado
 * - Dark footer with light text
 * - Multiple columns with navigation and info
 * - Professional branding and copyright
 */

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#1F3A5F] text-white py-16 md:py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          {/* Brand Column */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">☕</span>
              <h3
                className="text-xl font-bold"
                style={{ fontFamily: "'Playfair Display', serif" }}
              >
                Java
              </h3>
            </div>
            <p className="text-sm text-white/60 font-light leading-relaxed">
              Plataforma educacional completa sobre Java. Aprenda desde os fundamentos até arquiteturas modernas.
            </p>
          </div>

          {/* Learning Column */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">
              Aprendizado
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="#historia"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  História
                </a>
              </li>
              <li>
                <a
                  href="#sintaxe"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  Sintaxe
                </a>
              </li>
              <li>
                <a
                  href="#estrutura"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  Estrutura
                </a>
              </li>
              <li>
                <a
                  href="#conexoes"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  Ecossistema
                </a>
              </li>
            </ul>
          </div>

          {/* Resources Column */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">
              Recursos
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://docs.oracle.com/javase/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  Documentação Oficial
                </a>
              </li>
              <li>
                <a
                  href="https://www.oracle.com/java/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  Oracle Java
                </a>
              </li>
              <li>
                <a
                  href="https://openjdk.org/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  OpenJDK
                </a>
              </li>
              <li>
                <a
                  href="https://spring.io/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  Spring Framework
                </a>
              </li>
            </ul>
          </div>

          {/* Community Column */}
          <div>
            <h4 className="text-xs font-semibold tracking-widest uppercase text-white/40 mb-4">
              Comunidade
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href="https://www.java.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  Java.com
                </a>
              </li>
              <li>
                <a
                  href="https://stackoverflow.com/questions/tagged/java"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  Stack Overflow
                </a>
              </li>
              <li>
                <a
                  href="https://github.com/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  GitHub
                </a>
              </li>
              <li>
                <a
                  href="https://www.reddit.com/r/java/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-white/70 hover:text-white transition-colors"
                >
                  Reddit /r/java
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-white/10 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-xs text-white/40 font-light">
              &copy; {currentYear} Java Learning Platform. Todos os direitos reservados.
            </p>
            <p className="text-xs text-white/40 font-light">
              Desenvolvido com dedicação para a comunidade Java.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}

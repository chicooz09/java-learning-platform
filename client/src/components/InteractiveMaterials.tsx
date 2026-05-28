/**
 * Interactive Materials Component
 * 
 * Design Philosophy: Modernismo Corporativo Refinado
 * - Abas para vídeos e podcasts
 * - Cards interativos com hover effects
 * - Modais para visualização de conteúdo
 * - Responsive grid layout
 */

import { useState } from 'react';
import { Play } from 'lucide-react';
import MediaModal from './MediaModal';

interface Video {
  id: string;
  title: string;
  description: string;
  duration: string;
  thumbnail: string;
  embedUrl: string;
  tags: string[];
}

interface Podcast {
  id: string;
  title: string;
  description: string;
  duration: string;
  audioUrl: string;
  tags: string[];
}

const VIDEOS: Video[] = [
  {
    id: 'jvm-basics',
    title: 'Entendendo a JVM',
    description: 'Aprenda como a Java Virtual Machine funciona, desde a compilação até a execução. Explore o bytecode, classloaders e garbage collection.',
    duration: '28:45',
    thumbnail: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663030413140/euxTUnbReTWZAB4BYcbJyF/java-code-showcase-iS8EDnRUD45Ze8XkaNdtay.webp',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['JVM', 'Fundamentos', 'Arquitetura'],
  },
  {
    id: 'oop-deep-dive',
    title: 'OOP em Profundidade',
    description: 'Mergulhe nos conceitos avançados de Programação Orientada a Objetos: herança, polimorfismo, encapsulamento e abstração com exemplos práticos.',
    duration: '35:12',
    thumbnail: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663030413140/euxTUnbReTWZAB4BYcbJyF/java-features-illustration-S3EcLeAFNVTtyrf3ComJCo.webp',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['OOP', 'Padrões', 'Design'],
  },
  {
    id: 'spring-boot-intro',
    title: 'Spring Boot Essentials',
    description: 'Introdução ao Spring Boot: crie aplicações web robustas com configuração mínima. Explore Controllers, Services e Repositories.',
    duration: '42:30',
    thumbnail: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663030413140/euxTUnbReTWZAB4BYcbJyF/java-learning-community-EyqroC8Fs4Q6N3A6ZcgAnx.webp',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Spring Boot', 'Backend', 'Web'],
  },
  {
    id: 'streams-functional',
    title: 'Streams e Programação Funcional',
    description: 'Domine a API Streams do Java 8+. Aprenda filter, map, reduce e outras operações funcionais para processar coleções elegantemente.',
    duration: '31:15',
    thumbnail: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663030413140/euxTUnbReTWZAB4BYcbJyF/java-hero-background-HMqnkbakmeGSHLvaXYkywS.webp',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Streams', 'Funcional', 'Java 8+'],
  },
  {
    id: 'concurrency-threads',
    title: 'Concorrência e Threads',
    description: 'Entenda multithreading, sincronização e concurrent collections. Explore ExecutorService, Future e CompletableFuture.',
    duration: '39:48',
    thumbnail: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663030413140/euxTUnbReTWZAB4BYcbJyF/java-history-timeline-8Tj4HerYnJ3LKbZV8RB7TZ.webp',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Concorrência', 'Threads', 'Performance'],
  },
  {
    id: 'testing-junit',
    title: 'Testes com JUnit e Mockito',
    description: 'Aprenda a escrever testes unitários e de integração. Explore JUnit 5, Mockito e boas práticas de TDD.',
    duration: '33:22',
    thumbnail: 'https://d2xsxph8kpxj0f.cloudfront.net/310419663030413140/euxTUnbReTWZAB4BYcbJyF/java-code-showcase-iS8EDnRUD45Ze8XkaNdtay.webp',
    embedUrl: 'https://www.youtube.com/embed/dQw4w9WgXcQ',
    tags: ['Testes', 'JUnit', 'Qualidade'],
  },
];

const PODCASTS: Podcast[] = [
  {
    id: 'java-today',
    title: 'Java Today - Episódio 1',
    description: 'Discussão sobre as últimas novidades do Java 21 LTS, Virtual Threads e o futuro da plataforma. Com especialistas da comunidade.',
    duration: '45:30',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3',
    tags: ['Notícias', 'Java 21', 'Comunidade'],
  },
  {
    id: 'spring-stories',
    title: 'Spring Stories - Arquitetura Moderna',
    description: 'Explore padrões arquiteturais modernos com Spring: microserviços, event-driven architecture e reactive programming.',
    duration: '52:15',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3',
    tags: ['Spring', 'Arquitetura', 'Microserviços'],
  },
  {
    id: 'dev-talk',
    title: 'Dev Talk - Clean Code',
    description: 'Conversa sobre código limpo, design patterns e boas práticas. Como escrever código que outros desenvolvedores entendem e mantêm.',
    duration: '38:45',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3',
    tags: ['Código', 'Boas Práticas', 'Design'],
  },
  {
    id: 'java-ecosystem',
    title: 'Java Ecosystem - Ferramentas Essenciais',
    description: 'Mergulhe no ecossistema Java: Maven, Gradle, Docker, Kubernetes e ferramentas de CI/CD para desenvolvimento profissional.',
    duration: '48:20',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-4.mp3',
    tags: ['Ferramentas', 'DevOps', 'Ecossistema'],
  },
  {
    id: 'performance-tuning',
    title: 'Performance Tuning - Otimização Avançada',
    description: 'Técnicas avançadas de otimização: profiling, GC tuning, memory management e benchmarking com JMH.',
    duration: '55:10',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-5.mp3',
    tags: ['Performance', 'Otimização', 'Avançado'],
  },
  {
    id: 'security-best-practices',
    title: 'Security Best Practices - Protegendo Aplicações',
    description: 'Segurança em aplicações Java: autenticação, autorização, criptografia, OWASP Top 10 e mitigação de vulnerabilidades.',
    duration: '41:35',
    audioUrl: 'https://www.soundhelix.com/examples/mp3/SoundHelix-Song-6.mp3',
    tags: ['Segurança', 'Proteção', 'Boas Práticas'],
  },
];

type TabType = 'videos' | 'podcasts';

export default function InteractiveMaterials() {
  const [activeTab, setActiveTab] = useState<TabType>('videos');
  const [selectedMedia, setSelectedMedia] = useState<{
    type: 'video' | 'podcast';
    data: Video | Podcast;
  } | null>(null);

  return (
    <section id="materiais" className="py-20 md:py-32 bg-white">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-16">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-5 h-px bg-[#5A5248]" />
            <span className="text-xs font-semibold tracking-widest text-[#5A5248] uppercase">
              <span className="text-[#D4A574]">05</span> Materiais
            </span>
          </div>
          <h2
            className="text-5xl md:text-6xl font-bold text-[#1F3A5F] mb-4 leading-tight"
            style={{ fontFamily: "'Playfair Display', serif" }}
          >
            Aprenda com<br />
            <span className="italic text-[#D4A574]">vídeos e podcasts.</span>
          </h2>
          <p className="text-lg text-[#5A5248] font-light max-w-2xl">
            Conteúdo profissional produzido por especialistas. Vídeos detalhados e podcasts para aprender em qualquer lugar.
          </p>
        </div>

        {/* Tabs */}
        <div className="flex gap-4 mb-12 border-b border-[#E8E4DC] pb-4">
          <button
            onClick={() => setActiveTab('videos')}
            className={`px-6 py-3 font-medium text-sm transition-all duration-200 border-b-2 -mb-4 ${
              activeTab === 'videos'
                ? 'text-[#1F3A5F] border-[#D4A574]'
                : 'text-[#5A5248] border-transparent hover:text-[#1F3A5F]'
            }`}
          >
            Vídeos
          </button>
          <button
            onClick={() => setActiveTab('podcasts')}
            className={`px-6 py-3 font-medium text-sm transition-all duration-200 border-b-2 -mb-4 ${
              activeTab === 'podcasts'
                ? 'text-[#1F3A5F] border-[#D4A574]'
                : 'text-[#5A5248] border-transparent hover:text-[#1F3A5F]'
            }`}
          >
            Podcasts
          </button>
        </div>

        {/* Videos Grid */}
        {activeTab === 'videos' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
            {VIDEOS.map((video) => (
              <div
                key={video.id}
                onClick={() => setSelectedMedia({ type: 'video', data: video })}
                className="group bg-white rounded-xl border border-[#E8E4DC] overflow-hidden hover:border-[#D4A574] hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                {/* Thumbnail */}
                <div className="relative aspect-video bg-[#F8F7F4] overflow-hidden">
                  <img
                    src={video.thumbnail}
                    alt={video.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/50 transition-colors flex items-center justify-center">
                    <div className="w-16 h-16 rounded-full bg-white/90 flex items-center justify-center group-hover:bg-white group-hover:scale-110 transition-all duration-200">
                      <Play size={28} className="text-[#1F3A5F] ml-1" fill="currentColor" />
                    </div>
                  </div>
                  <div className="absolute bottom-3 right-3 bg-black/70 text-white text-xs font-mono px-2 py-1 rounded">
                    {video.duration}
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  <h3
                    className="text-lg font-semibold text-[#1F3A5F] mb-2 group-hover:text-[#D4A574] transition-colors"
                    style={{ fontFamily: "'Playfair Display', serif" }}
                  >
                    {video.title}
                  </h3>
                  <p className="text-sm text-[#5A5248] font-light leading-relaxed mb-3 line-clamp-2">
                    {video.description}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {video.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-xs font-mono px-2 py-1 rounded-full bg-[#FDF6F0] text-[#D4A574] border border-[#D4A574]/20"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Podcasts Grid */}
        {activeTab === 'podcasts' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 animate-in fade-in duration-300">
            {PODCASTS.map((podcast) => (
              <div
                key={podcast.id}
                onClick={() => setSelectedMedia({ type: 'podcast', data: podcast })}
                className="group bg-gradient-to-br from-[#1F3A5F] to-[#2C4A7F] rounded-xl border border-[#D4A574]/20 p-6 hover:border-[#D4A574] hover:shadow-lg transition-all duration-200 cursor-pointer"
              >
                {/* Podcast Icon */}
                <div className="w-16 h-16 rounded-full bg-[#D4A574]/20 flex items-center justify-center mb-4 group-hover:bg-[#D4A574]/30 transition-colors">
                  <svg
                    className="w-8 h-8 text-[#D4A574]"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm3.5-9c.83 0 1.5-.67 1.5-1.5S16.33 8 15.5 8 14 8.67 14 9.5s.67 1.5 1.5 1.5zm-7 0c.83 0 1.5-.67 1.5-1.5S9.33 8 8.5 8 7 8.67 7 9.5 7.67 11 8.5 11zm3.5 6.5c2.33 0 4.31-1.46 5.11-3.5H6.89c.8 2.04 2.78 3.5 5.11 3.5z" />
                  </svg>
                </div>

                {/* Content */}
                <h3
                  className="text-lg font-semibold text-white mb-2 group-hover:text-[#D4A574] transition-colors"
                  style={{ fontFamily: "'Playfair Display', serif" }}
                >
                  {podcast.title}
                </h3>
                <p className="text-sm text-white/70 font-light leading-relaxed mb-4 line-clamp-2">
                  {podcast.description}
                </p>

                {/* Duration */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono text-[#D4A574]">{podcast.duration}</span>
                  <Play size={16} className="text-[#D4A574] group-hover:scale-125 transition-transform" />
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-2">
                  {podcast.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-2 py-1 rounded-full bg-[#D4A574]/20 text-[#D4A574] border border-[#D4A574]/40"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Media Modal */}
      {selectedMedia && (
        <MediaModal
          isOpen={!!selectedMedia}
          onClose={() => setSelectedMedia(null)}
          type={selectedMedia.type}
          title={selectedMedia.data.title}
          description={selectedMedia.data.description}
          duration={selectedMedia.data.duration}
          embedUrl={selectedMedia.type === 'video' ? (selectedMedia.data as Video).embedUrl : undefined}
          audioUrl={selectedMedia.type === 'podcast' ? (selectedMedia.data as Podcast).audioUrl : undefined}
        />
      )}
    </section>
  );
}

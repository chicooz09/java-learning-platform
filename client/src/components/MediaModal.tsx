/**
 * Media Modal Component
 * 
 * Design Philosophy: Modernismo Corporativo Refinado
 * - Modal elegante para visualização de conteúdo
 * - Suporte para vídeos e podcasts
 * - Animações suaves de entrada/saída
 */

import { X } from 'lucide-react';

interface MediaModalProps {
  isOpen: boolean;
  onClose: () => void;
  type: 'video' | 'podcast';
  title: string;
  description: string;
  duration?: string;
  embedUrl?: string;
  audioUrl?: string;
}

export default function MediaModal({
  isOpen,
  onClose,
  type,
  title,
  description,
  duration,
  embedUrl,
  audioUrl,
}: MediaModalProps) {
  if (!isOpen) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black/50 z-40 animate-in fade-in duration-200"
        onClick={onClose}
      />

      {/* Modal */}
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 animate-in fade-in zoom-in-95 duration-200">
        <div className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
          {/* Header */}
          <div className="sticky top-0 bg-[#F8F7F4] border-b border-[#E8E4DC] px-6 py-4 flex items-center justify-between">
            <h2
              className="text-2xl font-bold text-[#1F3A5F]"
              style={{ fontFamily: "'Playfair Display', serif" }}
            >
              {title}
            </h2>
            <button
              onClick={onClose}
              className="p-2 hover:bg-white rounded-lg transition-colors text-[#5A5248]"
            >
              <X size={24} />
            </button>
          </div>

          {/* Content */}
          <div className="p-6 space-y-6">
            {/* Media Player */}
            {type === 'video' && embedUrl && (
              <div className="aspect-video bg-[#1F3A5F] rounded-lg overflow-hidden">
                <iframe
                  width="100%"
                  height="100%"
                  src={embedUrl}
                  title={title}
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            )}

            {type === 'podcast' && audioUrl && (
              <div className="bg-[#F8F7F4] rounded-lg p-6">
                <audio
                  controls
                  className="w-full"
                  controlsList="nodownload"
                >
                  <source src={audioUrl} type="audio/mpeg" />
                  Seu navegador não suporta o elemento de áudio.
                </audio>
              </div>
            )}

            {/* Info */}
            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-semibold text-[#5A5248] uppercase tracking-widest mb-2">
                  Descrição
                </h3>
                <p className="text-base text-[#5A5248] font-light leading-relaxed">
                  {description}
                </p>
              </div>

              {duration && (
                <div>
                  <h3 className="text-sm font-semibold text-[#5A5248] uppercase tracking-widest mb-2">
                    Duração
                  </h3>
                  <p className="text-base text-[#1F3A5F] font-medium">{duration}</p>
                </div>
              )}
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="w-full px-6 py-3 bg-[#1F3A5F] text-white font-medium rounded-lg hover:bg-[#2C4A7F] transition-all duration-200"
            >
              Fechar
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

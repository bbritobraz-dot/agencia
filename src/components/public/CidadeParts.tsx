'use client';

/*
 * Peças interativas das páginas "Criação de sites em [cidade]" (/criacao-de-sites/[slug]).
 * A página é Server Component; aqui ficam os cliques rastreados e os cards animados.
 */
import { motion, useReducedMotion } from 'framer-motion';
import { MessageCircle } from 'lucide-react';
import { AUTHORIZED_PORTFOLIO } from '@/config/projects';
import { ProjectCard } from '@/components/public/ProjectShowcase';
import { buildRunaWhatsAppUrl, trackRunaEvent } from '@/lib/analytics/tracker';

const EASE = [0.22, 1, 0.36, 1] as const;

export function CidadeWhatsApp({
  cidade,
  slug,
  label = 'Pedir orçamento no WhatsApp',
  className = '',
}: {
  cidade: string;
  slug: string;
  label?: string;
  className?: string;
}) {
  const message = `Olá! Vim pela página de criação de sites em ${cidade} e quero um orçamento para o site da minha empresa.`;
  return (
    <a
      href={buildRunaWhatsAppUrl(message)}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackRunaEvent('whatsapp_click', { placement: `cidade_${slug}` })}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-xl bg-[#C97F38] px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/15 transition-all hover:-translate-y-0.5 hover:bg-[#b06b29] ${className}`}
    >
      <MessageCircle className="h-5 w-5" />
      {label}
    </a>
  );
}

export function CidadeProjetos({ ids }: { ids: string[] }) {
  const reduce = !!useReducedMotion();
  const list = ids.flatMap((id) => AUTHORIZED_PORTFOLIO.filter((p) => p.id === id));

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((p, i) => (
        <motion.div
          key={p.id}
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.01 }}
          transition={{ duration: 0.6, delay: reduce ? 0 : (i % 3) * 0.08, ease: EASE }}
        >
          <ProjectCard p={p} reduce={reduce} />
        </motion.div>
      ))}
    </div>
  );
}

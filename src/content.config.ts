import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { TEMAS } from './config';

const chaves = (o: object) => Object.keys(o) as [string, ...string[]];

// Artigos em /content/[tema]/[slug].mdx
const guias = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './content' }),
  schema: z.object({
    title: z.string().max(60, 'title deve ter até 60 caracteres'),
    description: z.string().max(155, 'description deve ter até 155 caracteres'),
    h1: z.string().optional(),
    tema: z.enum(chaves(TEMAS)),
    // Caixa "Resposta rápida" no topo: até 3 pares rótulo/valor (ex.: Duração, Manutenção, Ideal para)
    resumo: z.array(z.object({ rotulo: z.string(), valor: z.string() })).max(3).optional(),
    // Fontes consultadas (fabricantes, sociedades de dermatologia, Procon). Opcional, mas recomendado.
    fontes: z.array(z.object({ nome: z.string(), url: z.string().url() })).default([]),
    publicadoEm: z.coerce.date(),
    atualizadoEm: z.coerce.date().optional(),
    // Guias: mínimo 4 (cobrado em scripts/checar-artigos.mjs). Notícias: opcional.
    faq: z.array(z.object({ pergunta: z.string(), resposta: z.string() })).default([]),
    draft: z.boolean().default(false),
  }),
});

export const collections = { guias };

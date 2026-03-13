import { Injectable } from '@angular/core';

export type Project = {
  id: number;
  title: string;
  category: string;
  year: string;
  location: string;
  cover: string;
  summary: string;
  intro: string;
  challenge: string;
  approach: string;
  outcome: string;
  gallery: string[];
  metrics: { label: string; value: string }[];
  stack: string[];
  liveUrl?: string;
  repoUrl?: string;
};

@Injectable({
  providedIn: 'root',
})
export class ProjectsService {
  private projects: Project[] = [
    {
      id: 1,
      title: 'Plataforma Inmobiliaria',
      category: 'UX / Frontend Case Study',
      year: '2026',
      location: 'Web App',
      cover:
        'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
      summary:
        'Una experiencia editorial para explorar propiedades premium, optimizada para conversión y lectura visual.',
      intro:
        'Este proyecto nació con una tensión clara: debía vender una experiencia aspiracional sin perder claridad funcional. La interfaz fue construida para sentirse más como una publicación de diseño que como un catálogo técnico.',
      challenge:
        'El mayor reto fue ordenar mucha información visual, técnica y comercial sin saturar la pantalla. El usuario debía poder “leer” el proyecto, no solo navegarlo.',
      approach:
        'Se trabajó con una jerarquía tipográfica muy marcada, bloques de narrativa, imágenes amplias y una estructura modular que permitiera mantener ritmo visual. El objetivo fue que cada sección respirara.',
      outcome:
        'El resultado fue una presentación más inmersiva y comprensible, con mejor percepción de valor del producto y una navegación más memorable.',
      gallery: [
        'https://images.unsplash.com/photo-1494526585095-c41746248156?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1484154218962-a197022b5858?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?auto=format&fit=crop&w=1200&q=80',
      ],
      metrics: [
        { label: 'Duracion', value: '6 semanas' },
        { label: 'Pantallas', value: '18+' },
        { label: 'Rol', value: 'Diseño + Frontend' },
      ],
      stack: ['Angular', 'TypeScript', 'Tailwind CSS', 'Responsive UI'],
      liveUrl: '#',
      repoUrl: '#',
    },
    {
      id: 2,
      title: 'Dashboard Financiero',
      category: 'Data / Product Design',
      year: '2025',
      location: 'SPA',
      cover:
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
      summary:
        'Un panel orientado a decisiones rápidas, con visualización clara y una narrativa visual mucho más madura.',
      intro:
        'La intención fue alejarse del dashboard corporativo genérico y construir una pieza visual sólida, sobria y con lectura inmediata.',
      challenge:
        'Existía demasiado ruido visual y múltiples prioridades compitiendo entre sí. El reto fue imponer orden sin volverlo frío o aburrido.',
      approach:
        'Se priorizó contraste, agrupación por contexto, una retícula editorial y una presentación de datos con más aire y mejor jerarquía.',
      outcome:
        'La experiencia final mejoró la lectura de indicadores clave y elevó la percepción de calidad del producto.',
      gallery: [
        'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=1200&q=80',
      ],
      metrics: [
        { label: 'Duracion', value: '4 semanas' },
        { label: 'Modulos', value: '12' },
        { label: 'Enfoque', value: 'Visualización' },
      ],
      stack: ['Angular', 'Charts', 'Tailwind CSS'],
      liveUrl: '#',
      repoUrl: '#',
    },
    {
      id: 3,
      title: 'Sitio de Marca Personal',
      category: 'Brand / Portfolio Experience',
      year: '2026',
      location: 'Portfolio',
      cover:
        'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80',
      summary:
        'Una identidad digital pensada como pieza de presentación, con foco en impacto visual y narrativa profesional.',
      intro:
        'Este proyecto buscó traducir una marca personal en una experiencia navegable, elegante y con presencia.',
      challenge:
        'Había que equilibrar personalidad visual con claridad profesional, evitando caer en una interfaz genérica.',
      approach:
        'Se utilizó una composición expresiva, bloques de contenido amplios y una estética editorial con contraste entre imagen, texto y espacio negativo.',
      outcome:
        'El resultado fue una presencia online mucho más sólida, coherente y recordable.',
      gallery: [
        'https://images.unsplash.com/photo-1518005020951-eccb494ad742?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1200&q=80',
        'https://images.unsplash.com/photo-1497215842964-222b430dc094?auto=format&fit=crop&w=1200&q=80',
      ],
      metrics: [
        { label: 'Duracion', value: '3 semanas' },
        { label: 'Objetivo', value: 'Conversión' },
        { label: 'Formato', value: 'Showcase' },
      ],
      stack: ['Angular', 'Tailwind CSS', 'UI Writing'],
      liveUrl: '#',
      repoUrl: '#',
    },
  ];

  getAll(): Project[] {
    return this.projects;
  }

  getById(id: number): Project | undefined {
    return this.projects.find((p) => p.id === id);
  }
}

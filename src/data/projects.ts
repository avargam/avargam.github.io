import { profile } from './profile';

export type ProjectId = 'sudoku' | 'recetario' | 'sitio' | 'programachi';

export interface ProjectLink {
  label: string;
  href: string;
  /** El principal va en rosa; el resto, con borde. */
  primary?: boolean;
}

/** Proyectos personales. Cada uno es una carpeta del escritorio y una ventana. */
export interface Project {
  id: ProjectId;
  /** Texto de la pestaña de la barra de tareas. */
  chip: string;
  /** Nombre bajo la carpeta, en líneas. */
  folder: string[];
  /** Título de la ventana. */
  window: string;
  color: string;
  eyebrow: string;
  title: string;
  description: string;
  tags: string[];
  highlight?: string;
  /** Qué muestra la vista previa animada. */
  legend: string;
  /** Enlaces externos (se abren en otra pestaña) o `mailto:`. */
  links: ProjectLink[];
  /** Aviso junto a los enlaces, sin enlace (p. ej., código privado). */
  notice?: string;
}

export const projects: Project[] = [
  {
    id: 'sudoku',
    chip: 'Sudoku Coach',
    folder: ['Sudoku', 'Coach'],
    window: 'sudoku-coach',
    color: '#FF6FA3',
    eyebrow: 'App Android - 2026',
    title: 'Sudoku Coach',
    description:
      'App Android que lee con la cámara un sudoku en papel, incluidos los números escritos a mano, y enseña el siguiente paso lógico en vez de la respuesta. Todo corre localmente.',
    tags: ['Kotlin', 'Jetpack Compose', 'OpenCV', 'ML Kit'],
    highlight: 'Incluye 13 técnicas de resolución',
    legend: 'Tablero detectado → lápiz → pista en tres etapas',
    links: [
      {
        label: 'Descargar APK',
        href: 'https://github.com/avargam/sudoku-coach/releases/latest',
        primary: true,
      },
      { label: 'Ver código', href: 'https://github.com/avargam/sudoku-coach' },
    ],
  },
  {
    id: 'recetario',
    chip: 'Recetario',
    folder: ['Recetario'],
    window: 'recetario',
    color: '#8ADBC8',
    eyebrow: 'App web - 2026',
    title: 'Recetario',
    description:
      'Red social de recetas: publicar, comentar, valorar y guardar en colecciones, con panel de moderación. Un lector basado en reglas convierte los pasos escritos en una tarjeta de íconos.',
    tags: ['Next.js', 'Django REST', 'PostgreSQL'],
    highlight: '171 íconos distintos en la tarjeta de recordatorio',
    legend: 'Cada paso escrito se vuelve íconos',
    links: [
      { label: 'Abrir app', href: 'https://proyecto-recetario-rose.vercel.app', primary: true },
    ],
  },
  {
    id: 'sitio',
    chip: 'Este sitio',
    folder: ['Este sitio'],
    window: 'avargam.github.io',
    color: '#FFE86B',
    eyebrow: 'Sitio web = 2026',
    title: 'Este sitio',
    description:
      'Esta página web: un cuarto ilustrado interactivo. Sin librerías de animación: SVG, CSS y Web Animations.',
    tags: ['Astro', 'TypeScript', 'Tailwind'],
    legend: 'El cuarto dentro del monitor del cuarto',
    links: [{ label: 'Ver código', href: 'https://github.com/avargam/avargam.github.io' }],
  },
  {
    id: 'programachi',
    chip: 'Programachi',
    folder: ['Programachi'],
    window: 'programachi',
    color: '#C6B8FF',
    eyebrow: 'Extensión de VSCode - 2026',
    title: 'Programachi',
    description:
      'Mascota virtual de pixel art que vive en el panel inferior de VSCode. Aliméntala, cuídala y juega con ella mientras te tomas un descanso de programar. Evoluciona dependiendo de qué tan bien la cuides.',
    tags: ['TypeScript', 'VSCode API', 'Vitest', 'esbuild'],
    highlight: '12 especies distintas para conocer',
    legend: 'Una pestaña más del panel, junto a Terminal',
    links: [
      {
        label: 'Pedir la extensión',
        href: `mailto:${profile.email}?subject=Programachi`,
        primary: true,
      },
    ],
    notice: 'Código privado',
  },
];

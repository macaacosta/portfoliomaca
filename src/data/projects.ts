export interface ProjectPiece {
  src: string;
  label: string;
  caption: string;
}

export interface ColorSwatch {
  hex: string;
  name: string;
}

export interface PortfolioFolder {
  id: string;
  number: string;
  kind: 'project' | 'about';
  title: string;
  shortTitle: string;
  subtitle: string;
  category: string;
  year: string;
  tagline: string;
  description: string;
  deliverables: string[];
  typography: string[];
  swatches: ColorSwatch[];
  /** Cardstock paper color for the physical tab & edge */
  paperBg: string;
  paperInk: string;
  /** Signature color strip matching the reference folder mood */
  stripBg: string;
  stripText: string;
  stripImage?: string;
  stripImagePosition?: string;
  /** Vertical offset for the staggered die-cut tab on desktop */
  tabTopPercent: number;
  pdfUrl?: string;
  pdfLabel?: string;
  pieces?: ProjectPiece[];
}

export const FOLDERS: PortfolioFolder[] = [
  {
    id: 'falta-sangre',
    number: '01',
    kind: 'project',
    title: 'FALTA SANGRE',
    shortTitle: 'Falta Sangre',
    subtitle: 'Campaña de Bien Público · Sistema Visual Integral',
    category: 'Campaña & Identidad',
    year: '2026',
    tagline: '«Cuando falta sangre, falta todo»',
    description:
      'Sistema de comunicación visual para fomentar la donación voluntaria de sangre en Santa Fe (14.06.26). La propuesta articula una estética directa, tipografía contundente y texturas de pincelada visceral sobre piezas de vía pública, gráfica impresa, merchandising y contenidos digitales.',
    deliverables: [
      'Sistema de afiches ("Lo vacío debería estar lleno", "Alguien esperaba, nadie donó")',
      'Cartelería de vía pública ("No esperes a que te pase · Involucrate")',
      'Díptico informativo ("Que no falte · Campaña para donar sangre posta")',
      'Merchandising: bolsas kraft y stickers circulares',
      'Grilla de posts e historias para redes sociales',
    ],
    typography: ['Fieldwork-Geo (Fat / Black / Bold)', 'Mr Eaves Mod OT (Reg / Bold)'],
    swatches: [
      { hex: '#A91B1B', name: 'Rojo Sangre' },
      { hex: '#141414', name: 'Negro Tinta' },
      { hex: '#C6C6C4', name: 'Gris Clínico' },
      { hex: '#F6F5F1', name: 'Blanco Papel' },
    ],
    paperBg: '#E4E2DD',
    paperInk: '#141414',
    stripBg: '#9E1B1B',
    stripText: '#F5F3EE',
    stripImage: '/projects/falta-sangre-p1.png',
    stripImagePosition: '28% 58%',
    tabTopPercent: 18,
    pdfUrl: '/downloads/falta-sangre-panel.pdf',
    pdfLabel: 'PANEL.final.pdf',
    pieces: [
      {
        src: '/projects/falta-sangre-p1.png',
        label: 'Panel integral de presentación',
        caption:
          'Puesta tipográfica, paleta cromática, sistema de afiches, díptico, merchandising y piezas para redes sociales.',
      },
    ],
  },
  {
    id: 'zuzana-licko',
    number: '02',
    kind: 'project',
    title: 'ZUZANA LICKO · EMIGRE',
    shortTitle: 'Zuzana Licko',
    subtitle: 'Diseño Editorial · Tríptico & Specimen Tipográfico',
    category: 'Editorial & Tipografía',
    year: '2025',
    tagline: '«Un misterio es la fuerza más estimulante para desencadenar la imaginación»',
    description:
      'Tríptico editorial tiro y retiro dedicado a Zuzana Licko, cofundadora de Emigre Fonts y referente fundamental de la tipografía digital experimental. La pieza combina composición tipográfica monumental, tramas de caracteres, retrato monocromo y especímenes de la familia Lo-Res.',
    deliverables: [
      'Tríptico editorial completo (tiro y retiro)',
      'Portada con lettering superpuesto "ZUZANA Licko"',
      'Trama tipográfica experimental sobre grilla modular',
      'Especímenes Lo-Res Monospaced & Lo-Res Outlined',
      'Reseña biográfica, proceso creativo y legado editorial',
    ],
    typography: ['Lo-Res Monospaced / Outlined', 'Display Geométrica & Serif Editorial'],
    swatches: [
      { hex: '#E32920', name: 'Rojo Emigre' },
      { hex: '#F5B84B', name: 'Ocre Dorado' },
      { hex: '#F3E3BE', name: 'Crema Archivo' },
      { hex: '#141414', name: 'Negro Alto Contraste' },
    ],
    paperBg: '#9E9D98',
    paperInk: '#111111',
    stripBg: '#E32920',
    stripText: '#F9F3E5',
    stripImage: '/projects/zuzana-licko-p1.png',
    stripImagePosition: '82% 45%',
    tabTopPercent: 10,
    pdfUrl: '/downloads/zuzana-licko-triptico.pdf',
    pdfLabel: 'triptico-zuzana-licko.pdf',
    pieces: [
      {
        src: '/projects/zuzana-licko-p1.png',
        label: 'Tiro · Portada, Retrato y Biografía',
        caption:
          'Cara exterior del tríptico: lettering monumental "ZUZANA Licko", código QR, reseña biográfica y retrato en alto contraste.',
      },
      {
        src: '/projects/zuzana-licko-p2.png',
        label: 'Retiro · Emigre, Tramas y Lo-Res',
        caption:
          'Cara interior: trama tipográfica experimental, ensayo sobre Emigre Magazine y specimens de la estética del píxel.',
      },
    ],
  },
  {
    id: 'triada-proceres',
    number: '03',
    kind: 'project',
    title: 'TRÍADA DE PRÓCERES',
    shortTitle: 'Tríada Próceres',
    subtitle: 'Ilustración Digital · Serie de 3 Afiches',
    category: 'Afiche & Fotomontaje',
    year: '2025',
    tagline: '«El que abrió el camino · La que luchó con raíces · El que creó la bandera»',
    description:
      'Serie de tres afiches de collage digital que reinterpreta figuras históricas clave a través de sus insignias y paisajes simbólicos. Cada pieza prescinde del rostro para ceder protagonismo al uniforme, los laureles y un óvalo narrativo enmarcado por cadenas, raíces o cinta patria.',
    deliverables: [
      'Afiche 01 · "El que abrió el camino" (San Martín / Los Andes)',
      'Afiche 02 · "La que luchó con raíces" (Juana Azurduy / Cerros)',
      'Afiche 03 · "El que creó la bandera" (Belgrano / Río Paraná)',
      'Composición en pergamino texturizado y tipografía serif clásica',
    ],
    typography: ['Serif Clásica de Exhibición'],
    swatches: [
      { hex: '#1844A0', name: 'Azul Andino' },
      { hex: '#AE3B3A', name: 'Carmesí Ocaso' },
      { hex: '#52A7D8', name: 'Celeste Patrio' },
      { hex: '#DFBA82', name: 'Pergamino' },
    ],
    paperBg: '#C4C2BC',
    paperInk: '#141414',
    stripBg: '#163D94',
    stripText: '#F4F1EA',
    stripImage: '/projects/triada-proceres-p1.png',
    stripImagePosition: '50% 42%',
    tabTopPercent: 27,
    pdfUrl: '/downloads/triada-afiches-proceres.pdf',
    pdfLabel: 'Triada-Afiches-Proceres.pdf',
    pieces: [
      {
        src: '/projects/triada-proceres-p1.png',
        label: '01 · El que abrió el camino',
        caption:
          'José de San Martín — Cadenas abiertas, cóndor en vuelo, laureles y cordillera andina.',
      },
      {
        src: '/projects/triada-proceres-p2.png',
        label: '02 · La que luchó con raíces',
        caption:
          'Juana Azurduy — Ramas y raíces entrelazadas, cielo carmesí y espada en la montaña.',
      },
      {
        src: '/projects/triada-proceres-p3.png',
        label: '03 · El que creó la bandera',
        caption:
          'Manuel Belgrano — Cinta celeste y blanca, pluma y tintero a orillas del río Paraná.',
      },
    ],
  },
  {
    id: 'sobre-mi',
    number: '04',
    kind: 'about',
    title: 'MACA ACOSTA · ARCHIVO',
    shortTitle: 'Sobre mí',
    subtitle: 'Diseño Gráfico · Comunicación Visual · Sistemas Editoriales',
    category: 'Perfil & Contacto',
    year: '2026',
    tagline: '«De la idea conceptual a piezas visuales con carácter»',
    description:
      'Portfolio y archivo personal de diseño gráfico. Desarrollo de sistemas visuales de campaña, piezas editoriales, composición tipográfica, afiches e ilustración digital con foco en la materialidad, la jerarquía tipográfica y el impacto conceptual.',
    deliverables: [
      'Identidad visual & sistemas de marca',
      'Diseño editorial (trípticos, dípticos, paneles y libros)',
      'Campañas de comunicación & vía pública',
      'Dirección de arte, fotomontaje & afichismo',
    ],
    typography: ['Cormorant Garamond', 'Space Grotesk', 'IBM Plex Mono'],
    swatches: [
      { hex: '#0D0D0D', name: 'Obsidiana' },
      { hex: '#E4E2DD', name: 'Papel Hueso' },
      { hex: '#A91B1B', name: 'Rojo Editorial' },
      { hex: '#163D94', name: 'Azul Cobalto' },
    ],
    paperBg: '#575754',
    paperInk: '#F2F0EB',
    stripBg: '#121212',
    stripText: '#ECE9E2',
    tabTopPercent: 14,
  },
];

import { Task, Partner, Review } from './types';

export const MOCK_TASKS: Task[] = [
  {
    id: '1',
    title: 'Saludo Inicial',
    description: 'Protocolo de bienvenida al comensal en menos de 30 segundos.',
    status: 'completed',
    time: 'Hoy, 10:30 AM',
    priority: 'high'
  },
  {
    id: '2',
    title: 'Mantenimiento de Mesa',
    description: 'Limpieza de migas y reordenamiento de cubiertos entre platos.',
    status: 'in-progress',
    progress: 45,
    priority: 'medium'
  },
  {
    id: '3',
    title: 'Presentación del Menú',
    description: 'Explicación de especiales del día y recomendaciones del chef.',
    status: 'in-progress',
    progress: 60,
    priority: 'high'
  },
  {
    id: '4',
    title: 'Despedida y Cierre',
    description: 'Agradecimiento final e invitación a regresar.',
    status: 'pending',
    priority: 'medium'
  },
  {
    id: '5',
    title: 'Encuesta de Satisfacción',
    description: 'Entrega del QR para evaluación de servicio.',
    status: 'pending',
    priority: 'low'
  }
];

export const MOCK_PARTNERS: Partner[] = [
  {
    id: 'p1',
    name: 'Pergamino Café',
    description: 'Experiencia sensorial completa en El Poblado.',
    rating: 4.9,
    reviews: 128,
    score: '9.8/10',
    image: 'https://picsum.photos/seed/pergamino/800/600',
    category: 'Café',
    priceRange: '$$',
    certified: true,
    metrics: { speed: 9.8, friendliness: 9.5, vibe: 9.2 }
  },
  {
    id: 'p2',
    name: 'El Cielo',
    description: 'Cocina creativa colombiana con momentos de inmersión sensorial.',
    rating: 5.0,
    reviews: 320,
    score: '9.8/10',
    image: 'https://picsum.photos/seed/elcielo/800/600',
    category: 'Alta Cocina',
    priceRange: '$$$$',
    certified: true,
    metrics: { speed: 9.7, friendliness: 9.9, vibe: 9.8 }
  },
  {
    id: 'p3',
    name: 'Oci.Mde',
    description: 'Gastronomía de cocción lenta ideal para compartir en grupo.',
    rating: 4.8,
    reviews: 185,
    score: '9.5/10',
    image: 'https://picsum.photos/seed/ocimde/800/600',
    category: 'Moderno',
    priceRange: '$$$',
    certified: true,
    metrics: { speed: 9.4, friendliness: 9.6, vibe: 9.5 }
  },
  {
    id: 'p4',
    name: 'Rituales',
    description: 'Café de especialidad del barrio La Sierra. Impacto social.',
    rating: 4.7,
    reviews: 540,
    score: '9.2/10',
    image: 'https://picsum.photos/seed/rituales/800/600',
    category: 'Café',
    priceRange: '$$',
    certified: true,
    metrics: { speed: 9.1, friendliness: 9.3, vibe: 9.2 }
  }
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    user: 'Mariana Gomez',
    avatar: 'https://picsum.photos/seed/mariana/100/100',
    date: 'Hace 2 días',
    rating: 5,
    comment: 'Excelente café y la velocidad del servicio es inigualable. El lugar perfecto para nómadas digitales que buscan buen WiFi y un gran espresso.'
  },
  {
    id: 'r2',
    user: 'Carlos Ruiz',
    avatar: 'https://picsum.photos/seed/carlos/100/100',
    date: 'Hace 1 semana',
    rating: 4,
    comment: 'El ambiente es muy tranquilo. Me encantó el cold brew. Solo doy 4 estrellas porque puede volverse un poco ruidoso durante las horas de almuerzo.'
  }
];

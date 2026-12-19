/**
 * Cartelera — upcoming shows.
 *
 * The three real posters (Luister, Maelo Ruiz, Jhon Alex Castaño) carry
 * their own artwork and event names. The remaining dates are placeholders
 * with future dates so the schedule reads as alive while the real lineup
 * is being confirmed — swap them as each show is booked.
 */

export type CardLayout = 'poster' | 'banner';

export interface Concert {
  artist: string;
  date: string;
  time?: string;
  genre: string;
  venue: string;
  img: string;
  layout: CardLayout;
  /** True when the show is confirmed and already announced. */
  confirmed?: boolean;
}

export const CONCERTS: Concert[] = [
  {
    artist: 'Luister',
    date: '22 May 2027',
    time: '8:30 PM',
    genre: 'Tropical',
    venue: 'El Animal de Animales — Bucaramanga',
    img: '/images/artists/luister.webp',
    layout: 'poster',
    confirmed: true,
  },
  {
    artist: 'Maelo Ruiz',
    date: '12 Feb 2027',
    time: '9:00 PM',
    genre: 'Salsa',
    venue: 'La Fiesta de la Salsa — Bucaramanga',
    img: '/images/artists/maelo.webp',
    layout: 'poster',
    confirmed: true,
  },
  {
    artist: 'Jhon Alex Castaño',
    date: '05 Mar 2027',
    time: '8:00 PM',
    genre: 'Vallenato',
    venue: 'La Noche del Chupe — Bucaramanga',
    img: '/images/artists/jhonales.webp',
    layout: 'poster',
    confirmed: true,
  },
  {
    artist: 'Carlos Vives',
    date: '26 Mar 2027',
    time: '8:30 PM',
    genre: 'Vallenato',
    venue: 'La Casa del Vallenato',
    img: '/images/artists/carlos-vives.webp',
    layout: 'banner',
  },
  {
    artist: 'Shakira',
    date: '09 Abr 2027',
    time: '9:30 PM',
    genre: 'Pop Latino',
    venue: 'Noche de Las Mulas',
    img: '/images/artists/shakira.webp',
    layout: 'banner',
  },
  {
    artist: 'Juanes',
    date: '30 Abr 2027',
    time: '9:00 PM',
    genre: 'Rock / Pop',
    venue: 'Baum Festival',
    img: '/images/artists/juanes.webp',
    layout: 'banner',
  },
  {
    artist: 'J Balvin',
    date: '18 Jun 2027',
    time: '10:00 PM',
    genre: 'Reggaetón',
    venue: 'Baum Festival',
    img: '/images/artists/j-balvin.webp',
    layout: 'banner',
  },
  {
    artist: 'Maluma',
    date: '09 Jul 2027',
    time: '9:00 PM',
    genre: 'Pop Urbano',
    venue: 'Noche de Las Mulas',
    img: '/images/artists/maluma.webp',
    layout: 'banner',
  },
];

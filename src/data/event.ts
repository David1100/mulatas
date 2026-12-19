/**
 * Featured event — the one the site should push.
 *
 * This is the single source of truth for the highlighted show. The
 * countdown, the section copy and the CTA all read from here, so the
 * event can be updated in one place.
 */

export interface FeaturedEvent {
  artist: string;
  /** Event name as printed on the poster. */
  eventName: string;
  /** ISO date of the show. */
  date: string;
  /** Human date, e.g. "SÁBADO 22 DE MAYO". */
  dateLabel: string;
  time: string;
  city: string;
  /** Poster artwork. */
  poster: string;
  /** WhatsApp number used for enquiries (digits + country code). */
  phone: string;
  /** Names listed on the poster. */
  lineup: string[];
  /** Palco booking numbers printed on the poster. */
  palcos: string[];
  /** Message pre-filled in WhatsApp. */
  message: string;
}

export const FEATURED_EVENT: FeaturedEvent = {
  artist: 'Luister',
  eventName: 'El Animal de Animales',
  date: '2027-05-22',
  dateLabel: 'SÁBADO 22 DE MAYO',
  time: '8:30 PM',
  city: 'Bucaramanga',
  poster: '/images/artists/luister.webp',
  phone: '573000000000',
  lineup: ['Luister La Voz', 'Grupo B', 'R Eventos'],
  palcos: ['3157070252', '3012275810', '3227155702'],
  message: 'Hola! Quiero información sobre las boletas para Luister - El Animal de Animales.',
};

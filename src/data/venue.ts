/**
 * Venue seating map — transcribed from the Producciones Mulatas floor plan.
 *
 * Structure (top to bottom):
 *   1. Stage (TARIMA)
 *   2. Seating blocks split by the PASARELA walkway
 *   3. Front row of numbered sections
 *   4. Platform zones (Zona de Menores, VIP)
 *   5. Priced tables/palcos
 *
 * Every cell is a real DOM element so it can be hovered, focused and
 * selected — this is not an image.
 */

export type SeatColor = 'red' | 'yellow' | 'green' | 'white' | 'blue' | 'magenta' | 'cyan';

export interface Seat {
  /** Label shown inside the cell. */
  label: string;
  color: SeatColor;
  /** Section code used for grouping (e.g. "A", "PA1"). */
  section: string;
  /** Price in COP, if this cell is a ticketed section. */
  price?: number;
  /** Human name, when the label alone is not self-explanatory. */
  name?: string;
}

/* ------------------------------------------------------------------ *
 * Seating blocks — left of the walkway
 * ------------------------------------------------------------------ */

export const LEFT_BLOCKS: Seat[][] = [
  // row 1
  [
    { label: '38', color: 'red', section: 'L-38' },
    { label: 'M', color: 'red', section: 'L-M' },
    { label: 'A', color: 'white', section: 'L-A' },
    { label: '1', color: 'yellow', section: 'L-1' },
    { label: '2', color: 'yellow', section: 'L-2' },
    { label: '3', color: 'yellow', section: 'L-3' },
  ],
  // row 2
  [
    { label: '39', color: 'red', section: 'L-39' },
    { label: 'N', color: 'red', section: 'L-N' },
    { label: 'B', color: 'white', section: 'L-B' },
    { label: '4', color: 'yellow', section: 'L-4' },
    { label: '5', color: 'yellow', section: 'L-5' },
    { label: '6', color: 'yellow', section: 'L-6' },
  ],
  // row 3
  [
    { label: '40', color: 'red', section: 'L-40' },
    { label: 'O', color: 'red', section: 'L-O' },
    { label: 'C', color: 'white', section: 'L-C' },
    { label: '7', color: 'yellow', section: 'L-7' },
    { label: '8', color: 'yellow', section: 'L-8' },
    { label: '9', color: 'yellow', section: 'L-9' },
  ],
  // row 4
  [
    { label: '41', color: 'red', section: 'L-41' },
    { label: 'P', color: 'red', section: 'L-P' },
    { label: 'D', color: 'white', section: 'L-D' },
    { label: '10', color: 'yellow', section: 'L-10' },
    { label: '11', color: 'yellow', section: 'L-11' },
    { label: '12', color: 'yellow', section: 'L-12' },
  ],
  // row 5
  [
    { label: '42', color: 'red', section: 'L-42' },
    { label: 'Q', color: 'red', section: 'L-Q' },
    { label: 'E', color: 'white', section: 'L-E' },
    { label: '19', color: 'green', section: 'L-19' },
    { label: '20', color: 'green', section: 'L-20' },
    { label: '21', color: 'green', section: 'L-21' },
  ],
  // row 6
  [
    { label: '43', color: 'red', section: 'L-43' },
    { label: 'R', color: 'red', section: 'L-R' },
    { label: 'F', color: 'white', section: 'L-F' },
    { label: '25', color: 'green', section: 'L-25' },
    { label: '26', color: 'green', section: 'L-26' },
    { label: '27', color: 'green', section: 'L-27' },
  ],
];

/* ------------------------------------------------------------------ *
 * Seating blocks — right of the walkway
 * ------------------------------------------------------------------ */

export const RIGHT_BLOCKS: Seat[][] = [
  // row 1
  [
    { label: '4', color: 'yellow', section: 'R-4' },
    { label: '5', color: 'yellow', section: 'R-5' },
    { label: '6', color: 'yellow', section: 'R-6' },
    { label: 'G', color: 'white', section: 'R-G' },
    { label: 'S', color: 'red', section: 'R-S' },
    { label: '44', color: 'red', section: 'R-44' },
  ],
  // row 2
  [
    { label: '10', color: 'yellow', section: 'R-10' },
    { label: '11', color: 'yellow', section: 'R-11' },
    { label: '12', color: 'yellow', section: 'R-12' },
    { label: 'H', color: 'white', section: 'R-H' },
    { label: 'T', color: 'red', section: 'R-T' },
    { label: '45', color: 'red', section: 'R-45' },
  ],
  // row 3
  [
    { label: '16', color: 'yellow', section: 'R-16' },
    { label: '17', color: 'yellow', section: 'R-17' },
    { label: '18', color: 'yellow', section: 'R-18' },
    { label: 'I', color: 'white', section: 'R-I' },
    { label: 'U', color: 'red', section: 'R-U' },
    { label: '46', color: 'red', section: 'R-46' },
  ],
  // row 4
  [
    { label: '22', color: 'yellow', section: 'R-22' },
    { label: '23', color: 'green', section: 'R-23' },
    { label: '24', color: 'green', section: 'R-24' },
    { label: 'J', color: 'white', section: 'R-J' },
    { label: 'V', color: 'red', section: 'R-V' },
    { label: '47', color: 'red', section: 'R-47' },
  ],
  // row 5
  [
    { label: '28', color: 'green', section: 'R-28' },
    { label: '29', color: 'green', section: 'R-29' },
    { label: '30', color: 'green', section: 'R-30' },
    { label: 'K', color: 'white', section: 'R-K' },
    { label: 'W', color: 'red', section: 'R-W' },
    { label: '48', color: 'red', section: 'R-48' },
  ],
  // row 6
  [
    { label: '35', color: 'green', section: 'R-35' },
    { label: '36', color: 'green', section: 'R-36' },
    { label: '37', color: 'green', section: 'R-37' },
    { label: 'L', color: 'white', section: 'R-L' },
    { label: 'X', color: 'red', section: 'R-X' },
    { label: '49', color: 'red', section: 'R-49' },
  ],
];

/** Single cell bridging the two blocks, bottom centre. */
export const CENTRE_SEAT: Seat = { label: '34', color: 'yellow', section: 'C-34' };

/** Front row of numbered sections, below the walkway. */
export const FRONT_ROW: Seat[] = Array.from({ length: 10 }, (_, i) => ({
  label: String(i + 1),
  color: 'red' as SeatColor,
  section: `F-${i + 1}`,
}));

/* ------------------------------------------------------------------ *
 * Platform zones and priced tables
 * ------------------------------------------------------------------ */

export interface Zone {
  name: string;
  color: SeatColor;
  price?: number;
  section: string;
  /** Grid span for the zone row. */
  span: number;
  notes?: string;
}

export const PLATFORM_ZONES: Zone[] = [
  { name: 'Zona de Menores', color: 'magenta', section: 'MEN', span: 1 },
  { name: 'VIP', color: 'cyan', section: 'VIP', span: 1 },
];

export const PRICED_TABLES: Zone[] = [
  { name: 'Inv. Especiales', color: 'yellow', price: 3700000, section: 'INV', span: 1 },
  { name: 'Yogurcito', color: 'green', price: 2900000, section: 'YOG', span: 1 },
  { name: 'Palco Joker', color: 'white', price: 2000000, section: 'JOK', span: 1 },
  { name: 'Palco Piponas', color: 'red', price: 1700000, section: 'PIP', span: 1 },
];

export const PRICED_ZONES: Zone[] = [
  { name: 'VIP', color: 'cyan', price: 100000, section: 'VIP-A', span: 1 },
  { name: 'Zona de Menores', color: 'magenta', price: 150000, section: 'MEN-A', span: 1 },
];

/** Colour tokens for each seat colour, used by the component. */
export const SEAT_COLORS: Record<SeatColor, { bg: string; fg: string }> = {
  red: { bg: '#e02020', fg: '#ffffff' },
  yellow: { bg: '#ffc400', fg: '#1a1200' },
  green: { bg: '#7ed321', fg: '#122000' },
  white: { bg: '#f2f2f2', fg: '#1a1a1a' },
  blue: { bg: '#2f6fd0', fg: '#ffffff' },
  magenta: { bg: '#c724e8', fg: '#ffffff' },
  cyan: { bg: '#00d9e5', fg: '#00232a' },
};

export function formatPrice(value: number): string {
  return `$${value.toLocaleString('es-CO')}`;
}

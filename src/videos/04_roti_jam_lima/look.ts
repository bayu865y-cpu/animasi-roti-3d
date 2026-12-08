// Light story for "Roti Jam Lima": late afternoon (jam lima sore) golden hour.
// Warm all the way through; mood rises a little at the stake-out ('selidik'
// / 'temu') then relaxes into warm evening at the callback ('end').
import type {Tod} from '../../engine/look/look';
export const TOD: [number, Tod][] = [
  [0, 'golden'],
  [32.4, 'golden'],
  [49.6, 'golden'],
];
export const INTERIOR = {
  shots: [] as string[],
  centre: [0, 0] as [number, number],
  pool: [0, 0, 0] as [number, number, number],
  lamp: [0, 2.3, 0] as [number, number, number],
  lampPt: [0, 2.25, 0] as [number, number, number],
  cool: [0, 2.2, 0] as [number, number, number],
  warm: [0, 2.7, 0] as [number, number, number],
};
/** afternoon mood 0..1 (0 = bright, 1 = deep tension) */
export const MOOD = (f: number) => {
  const t = f / 30;
  if (t < 20.9) return 0.3;
  if (t < 36.2) return 0.45;
  if (t < 42.1) return 0.6;
  if (t < 49.6) return 0.4;
  return 0.25;
};

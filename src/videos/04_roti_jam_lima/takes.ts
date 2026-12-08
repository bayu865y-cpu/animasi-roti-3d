// Continuous camera takes for "Roti Jam Lima"
// Framing notes (measured with the camera solver, see diag): a 3-person MS
// at fov 43 puts the camera at z ~21 (inside the far DINER awning), and a
// 4-person MS at fov 50 at z ~22.7 (inside the LAUNDRY building). Wide
// groups therefore use fov 55 + a tight group so the camera stays at
// z <= ~17.5 (above the 1.66 m far cars, clear of the far awnings at
// z >= 20.75). The loaf inserts are single-subject CU on the prop at
// az 25 so the baker's head stays > 0.5 m from the camera (no CAMFACE)
// and no face is cropped (no CROP).
import {K, type Take, type Kick, type Whip, type Flash, type Props} from '../../engine/camera/takes_api';
import {T} from '../../engine/core/clock';
import {SHOT_REAL as R} from './timeline';

export const PROPS: Props = {
  bakery_rack: [[-2.8, 0.9, 6.55], [1.2, 1.0, 0.45]],
  loaf_kayu: [[-2.8, 1.5, 6.55], 0.35],
};

export const TAKES: Take[] = [
  {
    name: 'hook',
    why: 'hook opening on the baker and the rack with smooth push-in',
    keys: [
      K(R.hook, 'baker', 'MCU', 14, 7, 42, {push: 1.06, settle: [0.04, 0.4]}),
      K(T('hook', 'hilang'), 'baker', 'MCU', 8, 6, 40, {move: 'arc', lead: 0.25, dur: 0.7, push: 1.08}),
    ],
  },
  {
    name: 'tokoh',
    why: 'baker counts the loaves on the rack',
    keys: [
      K(R.tokoh, ['baker', 'prop:bakery_rack'], 'MS', 22, 9, 48, {push: 1.05}),
      K(T('tokoh', 'sembilan'), 'baker', 'MCU', 12, 7, 41, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'korban1',
    why: 'baker accuses the kid who hangs around at five',
    keys: [
      K(R.korban1, ['baker', 'kid'], 'MS', -16, 8, 43, {push: 1.06}),
      K(T('korban1', 'bersumpah'), 'kid', 'MCU', -10, 7, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.09}),
    ],
  },
  {
    name: 'korban2',
    why: 'grandma saw a shadow by the rack, cop is called — fov 55 keeps the 3-person MS camera out of the far awning',
    keys: [
      K(R.korban2, ['baker', 'grandma', 'cop'], 'MS', -20, 8, 55, {push: 1.06}),
      K(T('korban2', 'bayangan'), 'grandma', 'MCU', -10, 7, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.09}),
    ],
  },
  {
    name: 'bukti',
    why: 'cop checks the till, the locked door, the shut window',
    keys: [
      K(R.bukti, ['cop', 'baker'], 'MS', 16, 9, 44, {push: 1.06}),
      K(T('bukti', 'terkunci'), 'cop', 'MCU', 10, 7, 40, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'selidik',
    why: 'cop stakes out behind the rack waiting for five o clock',
    keys: [
      K(R.selidik, ['cop', 'prop:bakery_rack'], 'MS', -20, 8, 48, {push: 1.06}),
      K(T('selidik', 'menunggu'), 'cop', 'MCU', -8, 7, 40, {move: 'arc', lead: 0.25, dur: 0.8, push: 1.09}),
    ],
  },
  {
    name: 'temu',
    why: 'at five sharp the baker herself takes the loaf — CU insert on the wooden loaf alone',
    keys: [
      K(R.temu, 'baker', 'MCU', 12, 8, 41, {push: 1.05}),
      K(T('temu', 'roti'), 'prop:loaf_kayu', 'CU', 25, 6, 40, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'penjelasan',
    why: 'the loaf is the wooden display loaf — CU insert on the loaf alone when "kayu" is said',
    keys: [
      K(R.penjelasan, ['baker', 'prop:loaf_kayu'], 'MS', 14, 8, 43, {push: 1.06}),
      K(T('penjelasan', 'kayu.'), 'prop:loaf_kayu', 'CU', 25, 6, 40, {move: 'pullpush', lead: 0.2, dur: 0.75, push: 1.07}),
    ],
  },
  {
    name: 'end',
    why: 'next day at five everyone watches and smiles — fov 55 + tight group + pullpush keep the camera out of the far cars and the LAUNDRY building',
    keys: [
      K(R.end, ['baker', 'kid', 'grandma', 'cop'], 'MS', -26, 9, 55, {push: 1.05}),
      K(T('end', 'tersenyum.'), 'baker', 'MCU', 6, 6, 40, {move: 'pullpush', lead: 0.2, dur: 0.7, push: 1.07}),
    ],
  },
];

export const KICKS: Kick[] = [
  {t: 2.45, a: 0.012, z: 0.012},
  {t: 38.59, a: 0.014, z: 0.014},
  {t: 44.55, a: 0.01, z: 0.01},
];
export const WHIPS: Whip[] = [];
export const FLASHES: Flash[] = [];

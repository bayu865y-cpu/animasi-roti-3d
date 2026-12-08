// Staging for "Roti Jam Lima"
// Action centred on x ~ -2.8 (in front of the grocery front, just east of
// the BAKERY unit): the lamp post at x -6.75 stands directly in front of
// the bakery front, so staging at x -7.0 puts the baker's face behind it
// (OCCL). At x -2.8 the nearest lamp is ~4 m away. Bread rack at z 6.55,
// people on the sidewalk at z ~7.5. Cars parked far from the action
// (x 10 and -16) so they never block the camera on the baker.
import {TOTAL, shotAt, W} from '../../engine/core/clock';
import {autoGaze} from '../../engine/core/staging';
import {PersonP, seq} from '../../engine/chars/rig';
import type {CarP, MeterP, Things} from '../../engine/kits/downtown/street';
import type {CartP} from '../../engine/kits/grocery/store';
export {TOTAL, shotAt};
export type Stage = {
  people: PersonP[];
  carts: CartP[];
  extra: string[];
  cars: CarP[];
  meters: MeterP[];
  things: Things;
  clock: number;
  nStoryCars: number;
};

const RACK: [number, number, number] = [-2.8, 0.9, 6.55];

export function stage(f: number): Stage {
  const s = shotAt(f);
  const lf = s.lf;
  const P: PersonP[] = [];
  const K: CarP[] = [];
  const Mt: MeterP[] = [];

  K.push(
    {p: [10.0, 0, 10.2], ry: Math.PI, col: '#2f4f6a'},
    {p: [-16.0, 0, 10.2], ry: Math.PI, col: '#a8443a'}
  );

  // Story clock: 17:00 (jam lima sore) for the whole video.
  const clockHours = 17.0;

  switch (s.name) {
    case 'hook': {
      P.push({
        who: 'baker',
        p: [-2.8, 0, 7.5],
        ...seq(lf, [[0, 'point', 'surprised'], [40, 'lookSide', 'worried']]),
        gaze: RACK,
      });
      break;
    }
    case 'tokoh': {
      P.push({
        who: 'baker',
        p: [-2.8, 0, 7.5],
        ...seq(lf, [[0, 'think', 'confused'], [60, 'point', 'neutral']]),
        gaze: RACK,
      });
      break;
    }
    case 'korban1': {
      P.push({
        who: 'baker',
        p: [-2.8, 0, 7.5],
        ...seq(lf, [[0, 'point', 'angry'], [70, 'lookSide', 'angry']]),
        gaze: [-1.2, 0.9, 7.7],
      });
      P.push({
        who: 'kid',
        p: [-1.2, 0, 7.7],
        ...seq(lf, [[0, 'shrug', 'surprised'], [55, 'lookSide', 'worried']]),
        gaze: [-2.8, 0.9, 7.5],
      });
      break;
    }
    case 'korban2': {
      P.push({
        who: 'baker',
        p: [-2.8, 0, 7.5],
        act: 'tired',
        expr: 'worried',
        gaze: [-4.4, 0.9, 7.7],
      });
      P.push({
        who: 'grandma',
        p: [-4.4, 0, 7.7],
        ...seq(lf, [[0, 'lookSide', 'worried'], [45, 'point', 'confused']]),
        gaze: RACK,
      });
      P.push({
        who: 'cop',
        p: [-1.0, 0, 7.8],
        act: 'idle',
        expr: 'suspicious',
        gaze: RACK,
      });
      break;
    }
    case 'bukti': {
      P.push({
        who: 'cop',
        p: [-1.0, 0, 7.7],
        ...seq(lf, [[0, 'think', 'suspicious'], [60, 'lookSide', 'confused']]),
        gaze: [-0.8, 0.8, 6.7],
      });
      P.push({
        who: 'baker',
        p: [-2.8, 0, 7.5],
        act: 'tired',
        expr: 'worried',
        gaze: [-1.0, 0.9, 7.7],
      });
      break;
    }
    case 'selidik': {
      P.push({
        who: 'cop',
        p: [-1.1, 0, 7.0],
        ...seq(lf, [[0, 'lookSide', 'suspicious'], [50, 'think', 'suspicious']]),
        gaze: RACK,
      });
      P.push({
        who: 'baker',
        p: [-2.8, 0, 7.5],
        act: 'idle',
        expr: 'neutral',
        gaze: RACK,
      });
      break;
    }
    case 'temu': {
      // W() already returns the LOCAL frame inside the shot; do NOT subtract SHOT_START again.
      const wTake = Math.max(0, Math.min(200, W('temu', 'mengambil')));
      P.push({
        who: 'baker',
        p: [-2.8, 0, 7.5],
        ...seq(lf, [
          [0, 'lookSide', 'surprised'],
          [wTake, 'pull', 'determined'],
          [wTake + 45, 'present', 'surprised'],
        ]),
        gaze: RACK,
      });
      P.push({
        who: 'cop',
        p: [-1.0, 0, 7.7],
        ...seq(lf, [[0, 'lookSide', 'surprised'], [wTake + 30, 'point', 'surprised']]),
        gaze: RACK,
      });
      break;
    }
    case 'penjelasan': {
      const wKayu = Math.max(0, Math.min(200, W('penjelasan', 'kayu.')));
      P.push({
        who: 'baker',
        p: [-2.8, 0, 7.5],
        ...seq(lf, [
          [0, 'present', 'surprised'],
          [wKayu, 'present', 'confused'],
          [wKayu + 60, 'slump', 'happy'],
        ]),
        gaze: RACK,
      });
      P.push({
        who: 'grandma',
        p: [-4.4, 0, 7.7],
        act: 'idle',
        expr: 'happy',
        gaze: RACK,
      });
      break;
    }
    case 'end': {
      P.push({
        who: 'baker',
        p: [-2.8, 0, 7.5],
        ...seq(lf, [[0, 'wink', 'happy'], [50, 'present', 'happy']]),
        gaze: 'cam',
      });
      P.push({
        who: 'kid',
        p: [-1.7, 0, 7.7],
        act: 'bounce',
        expr: 'happy',
        gaze: 'cam',
      });
      P.push({
        who: 'grandma',
        p: [-4.0, 0, 7.7],
        act: 'idle',
        expr: 'happy',
        gaze: 'cam',
      });
      P.push({
        who: 'cop',
        p: [-0.6, 0, 7.8],
        act: 'wink',
        expr: 'happy',
        gaze: 'cam',
      });
      break;
    }
  }

  autoGaze(P, Mt);
  return {
    people: P,
    carts: [],
    extra: [],
    cars: K,
    meters: Mt,
    things: {},
    clock: clockHours,
    nStoryCars: K.length,
  };
}

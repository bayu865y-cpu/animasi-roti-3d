// Set & hero props for "Roti Jam Lima"
// NEW props (kit additions, same flat-toon style): BakeryRack (wooden bread
// rack with real loaves + one pale wooden display loaf on the top shelf),
// CashCounter (counter with a cash drawer the cop checks in 'bukti').
// Staged at x -2.8 (not in front of the BAKERY unit at x -7.0: the lamp
// post at x -6.75 stands right there and occludes the baker's face).
// The display loaf slides forward off the shelf in 'temu' when the baker
// takes it, and stays slid out in 'penjelasan' / 'end'.
import React from 'react';
import * as THREE from 'three';
import type {Tod} from '../../engine/look/look';
import {useMats, Set, type Mats} from '../../engine/kits/grocery/store';
import {Town, StreetClock} from '../../engine/kits/downtown/town';
import {Car} from '../../engine/kits/downtown/street';
import {shotAt} from '../../engine/core/clock';
import type {Stage} from './stage';

export const AUDIO: {voice: string | null; bed: string | null} = {voice: null, bed: null};
export const useSetData = () => useMats();

type P = {d: Mats; f: number; st: Stage; cam: THREE.Vector3; vel: (THREE.Vector3 | null)[]; tod: Tod};

const LOAF_COLS = ['#c97b2e', '#d08a3a', '#b96f28'];

const BakeryRackProp: React.FC<{f: number; shotName: string}> = ({f, shotName}) => {
  const taken = shotName === 'temu' || shotName === 'penjelasan' || shotName === 'end';
  const slide = taken ? 0.18 : 0;
  const wobble = shotName === 'temu' ? Math.sin(f * 0.5) * 0.02 : 0;
  const shelfY = [0.32, 0.92, 1.47];

  return (
    <group position={[-2.8, 0, 6.55]} name="bakery_rack_0500">
      {/* side posts */}
      {[[-0.95, 0.95, 0], [0.95, 0.95, 0]].map(([px, py, pz], idx) => (
        <mesh key={idx} position={[px, py, pz]} castShadow receiveShadow>
          <boxGeometry args={[0.09, 1.9, 0.5]} />
          <meshStandardMaterial color="#4a2418" roughness={0.7} />
        </mesh>
      ))}
      {/* shelves + real loaves */}
      {shelfY.map((sy, si) => (
        <group key={si}>
          <mesh position={[0, sy, 0]} castShadow receiveShadow>
            <boxGeometry args={[1.98, 0.05, 0.55]} />
            <meshStandardMaterial color="#7a3b22" roughness={0.65} />
          </mesh>
          {si < 2 &&
            [-0.6, 0, 0.6].map((lx, li) => (
              <mesh key={li} position={[lx, sy + 0.1, 0]} castShadow receiveShadow>
                <boxGeometry args={[0.36, 0.15, 0.22]} />
                <meshStandardMaterial color={LOAF_COLS[(si + li) % 3]} roughness={0.6} />
              </mesh>
            ))}
        </group>
      ))}
      {/* wooden display loaf on the top shelf (pale wood, visibly not bread) */}
      <group position={[0, 1.56 + wobble, slide]} rotation={[taken ? -0.12 : 0, 0, 0]}>
        <mesh castShadow receiveShadow>
          <boxGeometry args={[0.44, 0.15, 0.24]} />
          <meshStandardMaterial color="#b98a4a" roughness={0.55} />
        </mesh>
        <mesh position={[0, 0.085, 0]} castShadow>
          <boxGeometry args={[0.4, 0.03, 0.2]} />
          <meshStandardMaterial color="#8a5a32" roughness={0.6} />
        </mesh>
        <mesh position={[0, 0, 0.125]} castShadow>
          <boxGeometry args={[0.44, 0.05, 0.01]} />
          <meshStandardMaterial color="#d9b078" roughness={0.55} />
        </mesh>
      </group>
      {/* small "ROTI" sign board on the rack */}
      <mesh position={[0, 2.02, 0]} castShadow>
        <boxGeometry args={[1.1, 0.22, 0.04]} />
        <meshStandardMaterial color="#fbf3e0" roughness={0.6} />
      </mesh>
    </group>
  );
};

const CashCounterProp: React.FC<{shotName: string}> = ({shotName}) => {
  const open = shotName === 'bukti' ? 0.14 : 0;
  return (
    <group position={[-0.8, 0, 6.7]} name="cash_counter_0500">
      <mesh position={[0, 0.45, 0]} castShadow receiveShadow>
        <boxGeometry args={[0.9, 0.9, 0.6]} />
        <meshStandardMaterial color="#6b5240" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.93, 0]} castShadow receiveShadow>
        <boxGeometry args={[1.0, 0.06, 0.7]} />
        <meshStandardMaterial color="#7a3b22" roughness={0.65} />
      </mesh>
      <mesh position={[0, 0.55, 0.3 + open]} castShadow receiveShadow>
        <boxGeometry args={[0.6, 0.22, 0.05]} />
        <meshStandardMaterial color="#8a5a32" roughness={0.55} />
      </mesh>
      <mesh position={[0, 0.55, 0.34 + open]} castShadow>
        <boxGeometry args={[0.12, 0.03, 0.03]} />
        <meshStandardMaterial color="#f2b234" metalness={0.4} roughness={0.35} />
      </mesh>
    </group>
  );
};

export const SetBefore: React.FC<P> = ({d, f, st, tod}) => {
  const sh = shotAt(f);
  return (
    <>
      <Set m={d} f={f} />
      <Town tod={tod} />
      <StreetClock hours={st.clock} />
      {st.cars.map((c, i) => <Car key={i} c={c} />)}
      <BakeryRackProp f={f} shotName={sh.name} />
      <CashCounterProp shotName={sh.name} />
    </>
  );
};

export const SetAfter: React.FC<P> = () => null;

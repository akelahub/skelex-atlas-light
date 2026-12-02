import type { JointId } from './landmarks';

/**
 * Support force measured by Skelex on the 360 UP and 360 FRONT.
 * Kilograms at the biceps cuff, pulled perpendicular to the upper arm.
 * Rows are arm angle (180 overhead to 0 hanging). Columns are degrees
 * outward. The blank row is the engagement point, where the spring
 * starts and the scale still read nothing. Duncan's own check is about ±0.2 kg,
 * and only for the arm length he set on the rig.
 */
export type ExoProduct = 'UP' | 'FRONT';

export const OUTWARD_STEPS = [-45, -40, -30, -20, -10, 0, 10, 20, 30, 40, 45] as const;

const ARM_ANGLES = [180, 170, 160, 150, 140, 130, 120, 110, 100, 90, 80, 70, 60, 50, 40, 30, 20, 10, 0] as const;

const UP: readonly (readonly (number | null)[])[] = [
  [1.3, 1.0, 1.0, 1.0, 0.9, 0.9, 0.9, 1.0, 1.0, 1.0, 1.3],
  [1.7, 1.6, 1.4, 1.4, 1.3, 1.3, 1.3, 1.4, 1.4, 1.6, 1.7],
  [2.2, 1.9, 1.8, 1.7, 1.7, 1.7, 1.7, 1.7, 1.8, 1.9, 2.2],
  [2.7, 2.4, 2.3, 2.1, 2.0, 2.0, 2.0, 2.1, 2.3, 2.4, 2.7],
  [3.1, 2.7, 2.6, 2.6, 2.5, 2.4, 2.5, 2.6, 2.6, 2.7, 3.1],
  [3.6, 3.2, 3.0, 2.8, 2.7, 2.7, 2.7, 2.8, 3.0, 3.2, 3.6],
  [4.0, 3.6, 3.3, 3.1, 3.1, 3.0, 3.1, 3.1, 3.3, 3.6, 4.0],
  [4.5, 4.0, 3.7, 3.6, 3.5, 3.4, 3.5, 3.6, 3.7, 4.0, 4.5],
  [4.6, 4.3, 3.8, 3.9, 3.8, 3.7, 3.8, 3.9, 3.8, 4.3, 4.6],
  [4.9, 4.6, 4.0, 4.1, 4.0, 3.9, 4.0, 4.1, 4.0, 4.6, 4.9],
  [5.1, 4.7, 4.3, 4.2, 4.1, 4.0, 4.1, 4.2, 4.3, 4.7, 5.1],
  [5.1, 4.5, 4.2, 4.1, 4.1, 4.0, 4.1, 4.1, 4.2, 4.5, 5.1],
  [5.1, 4.3, 4.0, 4.0, 4.0, 3.9, 4.0, 4.0, 4.0, 4.3, 5.1],
  [4.5, 4.0, 3.8, 3.5, 3.6, 3.5, 3.6, 3.5, 3.8, 4.0, 4.5],
  [3.4, 3.0, 2.9, 2.8, 2.8, 2.8, 2.8, 2.8, 2.9, 3.0, 3.4],
  [2.3, 2.1, 2.1, 2.0, 2.0, 2.0, 2.0, 2.0, 2.1, 2.1, 2.3],
  [null, null, null, null, null, null, null, null, null, null, null],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];

const FRONT: readonly (readonly (number | null)[])[] = [
  [0.8, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.7, 0.8],
  [1.3, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 0.9, 1.3],
  [1.8, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.3, 1.8],
  [2.2, 1.7, 1.7, 1.7, 1.7, 1.6, 1.7, 1.7, 1.7, 1.7, 2.2],
  [2.8, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.0, 2.8],
  [3.3, 2.5, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.4, 2.5, 3.3],
  [3.7, 2.8, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.7, 2.8, 3.7],
  [4.2, 3.2, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.1, 3.2, 4.2],
  [4.5, 3.7, 3.6, 3.5, 3.5, 3.4, 3.5, 3.5, 3.6, 3.7, 4.5],
  [4.9, 3.8, 3.7, 3.7, 3.7, 3.7, 3.7, 3.7, 3.7, 3.8, 4.9],
  [5.1, 4.0, 3.9, 3.9, 3.9, 3.8, 3.9, 3.9, 3.9, 4.0, 5.1],
  [5.2, 4.3, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.3, 5.2],
  [5.2, 4.3, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.0, 4.3, 5.2],
  [4.9, 4.2, 3.9, 3.9, 3.9, 3.8, 3.9, 3.9, 3.9, 4.2, 4.9],
  [4.5, 3.8, 3.6, 3.6, 3.5, 3.5, 3.5, 3.6, 3.6, 3.8, 4.5],
  [3.9, 3.1, 2.9, 2.8, 2.8, 2.7, 2.8, 2.8, 2.9, 3.1, 3.9],
  [2.9, 2.3, 2.1, 2.0, 2.0, 2.0, 2.0, 2.0, 2.1, 2.3, 2.9],
  [null, null, null, null, null, null, null, null, null, null, null],
  [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
];

const GRIDS: Record<ExoProduct, readonly (readonly (number | null)[])[]> = { UP, FRONT };

export type Point = { x: number; y: number };

export type ArmSupport = {
  side: 'L' | 'R';
  armhoek: number;
  kg: number;
};

export type BlanketReading = {
  product: ExoProduct;
  naarBuiten: number;
  raised: ArmSupport;
  low: ArmSupport;
};

function cell(value: number | null): number {
  return value ?? 0;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function bracket(axis: readonly number[], value: number): { index: number; span: number } {
  const ascending = axis[0] < axis[axis.length - 1];
  const limited = ascending
    ? clamp(value, axis[0], axis[axis.length - 1])
    : clamp(value, axis[axis.length - 1], axis[0]);
  for (let index = 0; index < axis.length - 1; index += 1) {
    const a = axis[index];
    const b = axis[index + 1];
    const inside = ascending ? limited >= a && limited <= b : limited <= a && limited >= b;
    if (inside) {
      const span = a === b ? 0 : (limited - a) / (b - a);
      return { index, span };
    }
  }
  return { index: axis.length - 2, span: 1 };
}

/** Kilograms from the measured grid. Angles between the rows are interpolated. */
export function supportKg(product: ExoProduct, armhoek: number, naarBuiten: number): number {
  const grid = GRIDS[product];
  const arm = bracket(ARM_ANGLES, armhoek);
  const outward = bracket(OUTWARD_STEPS, naarBuiten);
  const row0 = grid[arm.index];
  const row1 = grid[arm.index + 1];
  const z00 = cell(row0[outward.index]);
  const z01 = cell(row0[outward.index + 1]);
  const z10 = cell(row1[outward.index]);
  const z11 = cell(row1[outward.index + 1]);
  const top = z00 + (z01 - z00) * outward.span;
  const bottom = z10 + (z11 - z10) * outward.span;
  return top + (bottom - top) * arm.span;
}

function subtract(a: Point, b: Point): Point {
  return { x: a.x - b.x, y: a.y - b.y };
}

function length(point: Point): number {
  return Math.hypot(point.x, point.y);
}

/**
 * Angle between the trunk (pointing down) and the upper arm.
 * 0° is hanging, 180° is straight overhead. That is the arm column in Duncan's sheet.
 */
export function armhoekDegrees(shoulder: Point, elbow: Point, torsoDown: Point): number {
  const arm = subtract(elbow, shoulder);
  const armLength = length(arm);
  const torsoLength = length(torsoDown);
  if (armLength < 1e-6 || torsoLength < 1e-6) {
    return 0;
  }
  const cosine = clamp((arm.x * torsoDown.x + arm.y * torsoDown.y) / (armLength * torsoLength), -1, 1);
  return (Math.acos(cosine) * 180) / Math.PI;
}

export function stepOutward(current: number, direction: -1 | 1): number {
  const index = OUTWARD_STEPS.indexOf(current as (typeof OUTWARD_STEPS)[number]);
  const safe = index < 0 ? OUTWARD_STEPS.indexOf(0) : index;
  const next = clamp(safe + direction, 0, OUTWARD_STEPS.length - 1);
  return OUTWARD_STEPS[next];
}

type JointMap = Partial<Record<JointId, Point>>;

export function supportFromJoints(product: ExoProduct, naarBuiten: number, joints: JointMap): BlanketReading {
  const neck = joints.neck ?? { x: 0.5, y: 0.3 };
  const hip = joints.spineLower ?? { x: 0.5, y: 0.7 };
  const torsoDown = subtract(hip, neck);
  const sides = (['L', 'R'] as const).map((side) => {
    const shoulder = joints[`shoulder${side}`] ?? neck;
    const elbow = joints[`elbow${side}`] ?? shoulder;
    const armhoek = armhoekDegrees(shoulder, elbow, torsoDown);
    return { side, armhoek, kg: supportKg(product, armhoek, naarBuiten) };
  });
  const [raised, low] = [...sides].sort((a, b) => b.armhoek - a.armhoek);
  return { product, naarBuiten, raised, low };
}

export function formatKg(kg: number): string {
  return `${kg.toFixed(1).replace('.', ',')} kg`;
}

export function formatDegrees(value: number): string {
  return `${Math.round(value)}°`;
}

export function productLabel(product: ExoProduct): string {
  return product === 'UP' ? '360 UP' : '360 FRONT';
}

export function supportSentence(reading: BlanketReading): string {
  return `${productLabel(reading.product)} levert ${formatKg(reading.raised.kg)} op de geheven biceps en ${formatKg(reading.low.kg)} op de hangende arm. Armhoeken ${formatDegrees(reading.raised.armhoek)} en ${formatDegrees(reading.low.armhoek)}, ${formatDegrees(reading.naarBuiten)} opzij.`;
}

// Bug Vision — mode definitions.
// Each mode is a dramatic but biology-grounded color transform, applied live
// via a Skia color filter on every camera frame (vision-camera frame processor).

export type ModeId =
  | 'normal'
  | 'ant'
  | 'cockroach'
  | 'fly'
  | 'mosquito'
  | 'bee'
  | 'butterfly'
  | 'spider'
  | 'scorpion'
  | 'grasshopper';

export interface ModeDef {
  id: ModeId;
  emoji: string;
  labelKey: string;
  colorMatrix?: number[];
  blurSigma?: number;
}

// ---- MATRICES ------------------------------------------------------------

// Bee — UV vision (300–500nm). Red crushed, blues/violets boosted.
const beeMatrix = [
  0.00,  0.10,  0.80, 0,  0,
  0.00,  0.65,  0.45, 0,  0,
  0.00,  0.35,  1.55, 0,  0,
  0,     0,     0,    1,  0,
];

// Mosquito — thermal IR. Bright→red/yellow, dark→deep blue.
const mosquitoMatrix = [
  1.50,  1.80,  0.60, 0,  -0.30,
  0.30,  1.00,  0.10, 0,  -0.40,
 -0.80, -0.80,  0.20, 0,   0.70,
  0,     0,     0,    1,   0,
];

// Butterfly — 15 photoreceptors. Extreme channel separation → neon saturation.
const butterflyMatrix = [
  2.00, -0.50, -0.50, 0,  0,
 -0.50,  2.00, -0.50, 0,  0,
 -0.50, -0.50,  2.00, 0,  0,
  0,     0,     0,    1,  0,
];

// Spider — 8 simple eyes. UV + polarized light sensitivity. Low-res detail but
// wide motion field. Translation: icy blue-violet wash + boosted edges.
const spiderMatrix = [
  0.20,  0.10,  0.40, 0,  -0.05,
  0.00,  0.40,  0.30, 0,  -0.05,
  0.40,  0.30,  1.30, 0,   0.10,
  0,     0,     0,    1,   0,
];

// Scorpion — real biology: scorpions FLUORESCE bright cyan-green under UV.
// They hunt at night where their UV-lit prey glows. Translation: crushed
// dark baseline + bright luminance bursts in cyan/green.
const scorpionMatrix = [
  0.00,  0.00,  0.00, 0,  -0.10,
  0.00,  0.90,  0.70, 0,  -0.35,
  0.00,  0.50,  0.90, 0,  -0.25,
  0,     0,     0,    1,   0,
];

// Cockroach — near-dark specialist, green peak receptor, motion-tuned.
const cockroachMatrix = [
  0.00,  0.40,  0.00, 0,  -0.20,
  0.10,  2.20,  0.20, 0,  -0.30,
  0.00,  0.40,  0.00, 0,  -0.20,
  0,     0,     0,    1,   0,
];

// Fly — compound eye. Low resolution + extreme saturation.
const flyMatrix = [
  1.60, -0.20, -0.20, 0,  -0.10,
 -0.20,  1.60, -0.20, 0,  -0.10,
 -0.20, -0.20,  1.60, 0,  -0.10,
  0,     0,     0,    1,   0,
];

// Grasshopper — 5 eyes (2 compound + 3 simple ocelli), wide panoramic view,
// strong green and UV sensitivity. Translation: oversaturated grassy green
// with boosted highlights to feel hyper-aware of surroundings.
const grasshopperMatrix = [
  0.40,  0.30,  0.10, 0,  -0.05,
  0.10,  1.70,  0.20, 0,   0.00,
  0.10,  0.30,  0.80, 0,  -0.05,
  0,     0,     0,    1,   0,
];

// Ant — very poor resolution, near-sighted.
const antMatrix = [
  0.60,  0.30,  0.10, 0,  0,
  0.30,  0.60,  0.10, 0,  0,
  0.20,  0.40,  0.40, 0,  0,
  0,     0,     0,    1,  0,
];

export const MODES: ModeDef[] = [
  { id: 'normal',    emoji: '👁️', labelKey: 'mode.normal' },
  { id: 'bee',       emoji: '🐝', labelKey: 'mode.bee',       colorMatrix: beeMatrix },
  { id: 'fly',       emoji: '🪰', labelKey: 'mode.fly',       colorMatrix: flyMatrix,      blurSigma: 4 },
  { id: 'mosquito',  emoji: '🦟', labelKey: 'mode.mosquito',  colorMatrix: mosquitoMatrix },
  { id: 'cockroach', emoji: '🪳', labelKey: 'mode.cockroach', colorMatrix: cockroachMatrix },
  { id: 'spider',    emoji: '🕷️', labelKey: 'mode.spider',    colorMatrix: spiderMatrix,   blurSigma: 2 },
  { id: 'butterfly', emoji: '🦋', labelKey: 'mode.butterfly', colorMatrix: butterflyMatrix },
  { id: 'scorpion',  emoji: '🦂', labelKey: 'mode.scorpion',  colorMatrix: scorpionMatrix },
  { id: 'grasshopper',    emoji: '🦗', labelKey: 'mode.grasshopper',    colorMatrix: grasshopperMatrix },
  { id: 'ant',       emoji: '🐜', labelKey: 'mode.ant',       colorMatrix: antMatrix,      blurSigma: 8 },
];

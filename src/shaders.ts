// SkSL runtime-effect shaders for Bug Vision modes that can't be expressed
// with a simple 4x5 color matrix. Each shader samples the camera frame (as a
// child shader) and outputs a re-colored pixel.

// Hexagonal compound-eye mosaic (for fly mode).
// Quantizes UVs onto a hex grid and samples each hex center, producing the
// classic "fly's eye" look.
export const HEX_MOSAIC_SKSL = `
uniform shader image;
uniform float2 resolution;
uniform float cellSize;

half4 main(float2 pos) {
  float2 p = pos / cellSize;
  // Hex grid via axial coords
  float q = (2.0/3.0) * p.x;
  float r = (-1.0/3.0) * p.x + (sqrt(3.0)/3.0) * p.y;
  float rq = floor(q + 0.5);
  float rr = floor(r + 0.5);
  // Round to nearest hex
  float rs = floor(-q - r + 0.5);
  float qDiff = abs(rq - (q));
  float rDiff = abs(rr - (r));
  float sDiff = abs(rs - (-q - r));
  if (qDiff > rDiff && qDiff > sDiff) {
    rq = -rr - rs;
  } else if (rDiff > sDiff) {
    rr = -rq - rs;
  }
  float hx = cellSize * 1.5 * rq;
  float hy = cellSize * sqrt(3.0) * (rr + rq / 2.0);
  half4 c = image.eval(float2(hx, hy));
  // Subtle ring / vignette per cell to reinforce the compound-eye look
  float2 local = pos - float2(hx, hy);
  float d = length(local) / cellSize;
  c.rgb *= smoothstep(1.0, 0.4, d);
  return c;
}
`;

// Thermal / heat-map (for mosquito mode).
// Re-maps luminance to a cold→hot gradient. Warm, skin-toned regions become
// bright yellow/red; dark regions become deep blue/black.
export const THERMAL_SKSL = `
uniform shader image;

half4 main(float2 pos) {
  half4 c = image.eval(pos);
  // Boost luminance using skin-tone-weighted channels so warm things pop.
  float warm = 0.7 * c.r + 0.25 * c.g + 0.05 * c.b;
  // Gradient: black -> blue -> purple -> red -> orange -> yellow -> white
  float t = clamp(warm, 0.0, 1.0);
  half3 col;
  if (t < 0.25)      col = mix(half3(0.0, 0.0, 0.1), half3(0.2, 0.0, 0.6), t / 0.25);
  else if (t < 0.50) col = mix(half3(0.2, 0.0, 0.6), half3(0.9, 0.1, 0.2), (t - 0.25) / 0.25);
  else if (t < 0.75) col = mix(half3(0.9, 0.1, 0.2), half3(1.0, 0.7, 0.0), (t - 0.50) / 0.25);
  else               col = mix(half3(1.0, 0.7, 0.0), half3(1.0, 1.0, 0.9), (t - 0.75) / 0.25);
  return half4(col, 1.0);
}
`;

// Cockroach / generic night-vision — heavy gain + green tint + soft grain.
export const NIGHT_VISION_SKSL = `
uniform shader image;
uniform float gain;

half4 main(float2 pos) {
  half4 c = image.eval(pos);
  float lum = 0.299 * c.r + 0.587 * c.g + 0.114 * c.b;
  lum = clamp(lum * gain, 0.0, 1.0);
  // Phosphor-green monochrome tint
  half3 col = half3(lum * 0.2, lum * 1.0, lum * 0.3);
  return half4(col, 1.0);
}
`;

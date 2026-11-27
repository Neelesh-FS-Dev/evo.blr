/** Clamp a value to the range [0, 1]. Scroll progress and stage math use this everywhere. */
export function clamp01(value: number): number {
  if (Number.isNaN(value)) return 0
  return Math.min(1, Math.max(0, value))
}

/**
 * Map scroll progress (0 to 1) to a stage index (0 to stageCount - 1).
 * Stage boundaries fall at equal steps: with five stages, 0.2, 0.4, 0.6 and 0.8 start the next stage.
 * progress 1 stays on the last stage.
 */
export function stageForProgress(progress: number, stageCount: number): number {
  if (stageCount <= 0) return 0
  const index = Math.floor(clamp01(progress) * stageCount)
  return Math.min(stageCount - 1, index)
}

/** Map scroll progress to the frame to draw. Frame 0 is the first frame, frame count - 1 the last. */
export function frameIndexForProgress(progress: number, frameCount: number): number {
  if (frameCount <= 1) return 0
  return Math.round(clamp01(progress) * (frameCount - 1))
}

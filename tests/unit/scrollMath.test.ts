import { describe, expect, it } from 'vitest'
import { clamp01, frameIndexForProgress, stageForProgress } from '../../src/lib/scrollMath'

describe('clamp01', () => {
  it('keeps values in the unit interval and treats NaN as 0', () => {
    expect(clamp01(-1)).toBe(0)
    expect(clamp01(0.4)).toBe(0.4)
    expect(clamp01(3)).toBe(1)
    expect(clamp01(Number.NaN)).toBe(0)
  })
})

describe('stageForProgress', () => {
  it('maps five equal stages and keeps progress 1 on the last stage', () => {
    expect(stageForProgress(0, 5)).toBe(0)
    expect(stageForProgress(0.19, 5)).toBe(0)
    expect(stageForProgress(0.2, 5)).toBe(1)
    expect(stageForProgress(0.6, 5)).toBe(3)
    expect(stageForProgress(0.99, 5)).toBe(4)
    expect(stageForProgress(1, 5)).toBe(4)
  })

  it('is reversible: the same progress always gives the same stage', () => {
    const forward = [0.1, 0.3, 0.55, 0.9].map((p) => stageForProgress(p, 5))
    const reverse = [0.9, 0.55, 0.3, 0.1].map((p) => stageForProgress(p, 5)).reverse()
    expect(reverse).toEqual(forward)
  })

  it('handles degenerate inputs', () => {
    expect(stageForProgress(0.5, 0)).toBe(0)
    expect(stageForProgress(-0.5, 5)).toBe(0)
  })
})

describe('frameIndexForProgress', () => {
  it('spans the first and last frame exactly', () => {
    expect(frameIndexForProgress(0, 60)).toBe(0)
    expect(frameIndexForProgress(1, 60)).toBe(59)
    expect(frameIndexForProgress(0.5, 60)).toBe(30)
  })

  it('never returns an index outside the sequence', () => {
    expect(frameIndexForProgress(-2, 60)).toBe(0)
    expect(frameIndexForProgress(9, 60)).toBe(59)
    expect(frameIndexForProgress(0.7, 1)).toBe(0)
  })
})

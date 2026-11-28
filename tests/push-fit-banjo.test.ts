import { expect, test } from "bun:test"
import {
  getPushFitBanjoDimensions,
  modelDefinitionSchema,
  parseModelString,
  pushFitBanjoModelPropsSchema,
} from "../src"

test("pushfitbanjo resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pushfitbanjo_tubeod6mm_threadd10mm_threadpitch1mm_h25mm_releaseod10mm_eyeod20mm_eyet8mm_sleevedcollet",
  )
  expect(parsed).toEqual({
    fn: "pushfitbanjo",
    tubeOuterDiameter: 6,
    boltThreadDiameter: 10,
    threadPitch: 1,
    boltHeight: 25,
    releaseRingDiameter: 10,
    banjoEyeOuterDiameter: 20,
    banjoEyeThickness: 8,
    sleevedCollet: true,
  })
  expect(getPushFitBanjoDimensions().banjoAnnularWall).toBeCloseTo(5, 6)
})

test("pushfitbanjo supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pushfitbanjo_tubeod8mm_threadd12mm_threadpitch1.25mm_h30mm_releaseod12.5mm_eyeod24mm_eyet10mm",
  )
  expect(parsed.fn).toBe("pushfitbanjo")
  if (parsed.fn !== "pushfitbanjo") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pushFitBanjoModelPropsSchema.parse({})).toBeDefined()
})

test("pushfitbanjo rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("pushfitbanjo_spec(legacy)")).toThrow()
  expect(() => parseModelString("pushfitbanjo_threadd10mm_eyeod11mm")).toThrow()
})

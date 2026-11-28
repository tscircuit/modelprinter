import { expect, test } from "bun:test"
import {
  getPushFitCrossDimensions,
  modelDefinitionSchema,
  parseModelString,
  pushFitCrossModelPropsSchema,
} from "../src"

test("pushfitcross resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pushfitcross_tubeod6mm_span40mm_angle90deg_releaseod10mm_bodyod12mm_sleevedcollet",
  )
  expect(parsed).toEqual({
    fn: "pushfitcross",
    tubeOuterDiameter: 6,
    armSpan: 40,
    branchAngle: 90,
    releaseRingDiameter: 10,
    bodyOuterDiameter: 12,
    sleevedCollet: true,
  })
  expect(getPushFitCrossDimensions().singleArmReach).toBeCloseTo(20, 6)
})

test("pushfitcross supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pushfitcross_tubeod8mm_span48mm_angle90deg_releaseod13mm_bodyod15.5mm",
  )
  expect(parsed.fn).toBe("pushfitcross")
  if (parsed.fn !== "pushfitcross") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pushFitCrossModelPropsSchema.parse({})).toBeDefined()
})

test("pushfitcross rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("pushfitcross_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("pushfitcross_releaseod13mm_bodyod12mm"),
  ).toThrow()
})

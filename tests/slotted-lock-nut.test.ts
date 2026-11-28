import { expect, test } from "bun:test"
import {
  getSlottedLockNutDimensions,
  modelDefinitionSchema,
  parseModelString,
  slottedLockNutModelPropsSchema,
} from "../src"

test("slottedlocknut resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "slottedlocknut_threadd6mm_af10mm_h7mm_slots3_slotw1mm_slotdepth3mm_topid5.8mm_taperedcrown",
  )
  expect(parsed).toEqual({
    fn: "slottedlocknut",
    threadDiameter: 6,
    acrossFlats: 10,
    height: 7,
    slots: 3,
    slotWidth: 1,
    slotDepth: 3,
    topInnerDiameter: 5.8,
    taperedCrown: true,
  })
  expect(getSlottedLockNutDimensions().unslottedHexBaseHeight).toBeCloseTo(4, 6)
})

test("slottedlocknut supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "slottedlocknut_threadd8mm_af13mm_h9mm_topid7.7mm",
  )
  expect(parsed.fn).toBe("slottedlocknut")
  if (parsed.fn !== "slottedlocknut") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(slottedLockNutModelPropsSchema.parse({})).toBeDefined()
})

test("slottedlocknut rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("slottedlocknut_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("slottedlocknut_threadd6mm_topid6.5mm"),
  ).toThrow()
})

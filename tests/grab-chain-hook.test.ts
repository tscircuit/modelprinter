import { expect, test } from "bun:test"
import {
  getGrabChainHookDimensions,
  grabChainHookModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("grabchainhook resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "grabchainhook_h80mm_w50mm_t16mm_slot8mm_slotd20mm_bendr12mm_eyeid12mm_eyeod28mm",
  )
  expect(parsed).toEqual({
    fn: "grabchainhook",
    overallHeight: 80,
    overallWidth: 50,
    bodyThickness: 16,
    slotWidth: 8,
    slotDepth: 20,
    saddleBendRadius: 12,
    eyeInnerDiameter: 12,
    eyeOuterDiameter: 28,
  })
  expect(getGrabChainHookDimensions().eyeRingWall).toBeCloseTo(8, 6)
})

test("grabchainhook supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "grabchainhook_h100mm_w64mm_t20mm_slot10mm_slotd25mm_bendr15mm_eyeid16mm_eyeod36mm",
  )
  expect(parsed.fn).toBe("grabchainhook")
  if (parsed.fn !== "grabchainhook") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(grabChainHookModelPropsSchema.parse({})).toBeDefined()
})

test("grabchainhook rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("grabchainhook_spec(legacy)")).toThrow()
  expect(() => parseModelString("grabchainhook_eyeid28mm_eyeod28mm")).toThrow()
})

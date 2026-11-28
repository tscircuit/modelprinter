import { expect, test } from "bun:test"
import {
  getHoistCeilingClevisDimensions,
  hoistCeilingClevisModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("hoistceilingclevis resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "hoistceilingclevis_w120mm_d100mm_flanget12mm_h80mm_gap35mm_cheekt12mm_pin20mm_pinz55mm_holes4_hole11mm_pitchx90mm_pitchy70mm",
  )
  expect(parsed).toEqual({
    fn: "hoistceilingclevis",
    flangeWidth: 120,
    flangeDepth: 100,
    flangeThickness: 12,
    overallDropHeight: 80,
    clevisJawGap: 35,
    cheekThickness: 12,
    clevisPinDiameter: 20,
    pinDropZ: 55,
    holes: 4,
    mountHoleDiameter: 11,
    holePitchX: 90,
    holePitchY: 70,
  })
  expect(getHoistCeilingClevisDimensions().outerCheekSpan).toBeCloseTo(59, 6)
})

test("hoistceilingclevis supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "hoistceilingclevis_w150mm_d120mm_flanget15mm_h95mm_gap42mm_cheekt15mm_pin24mm_pinz65mm_holes4_hole13.5mm_pitchx115mm_pitchy85mm",
  )
  expect(parsed.fn).toBe("hoistceilingclevis")
  if (parsed.fn !== "hoistceilingclevis") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(hoistCeilingClevisModelPropsSchema.parse({})).toBeDefined()
})

test("hoistceilingclevis rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("hoistceilingclevis_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("hoistceilingclevis_h80mm_pin20mm_pinz75mm"),
  ).toThrow()
})

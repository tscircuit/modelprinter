import { expect, test } from "bun:test"
import {
  getRackPunchDeckDimensions,
  modelDefinitionSchema,
  parseModelString,
  rackPunchDeckModelPropsSchema,
} from "../src"

test("rackpunchdeck resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rackpunchdeck_w900mm_d600mm_t2mm_h40mm_hole8mm_pitchx20mm_pitchy20mm_edge10mm_ribs3_ribh30mm_ribw20mm_ribpitch300mm_waterfall40mm",
  )
  expect(parsed).toEqual({
    fn: "rackpunchdeck",
    width: 900,
    depth: 600,
    sheetThickness: 2,
    overallHeight: 40,
    punchHoleDiameter: 8,
    holePitchX: 20,
    holePitchY: 20,
    edgeMargin: 10,
    ribs: 3,
    ribHeight: 30,
    ribWidth: 20,
    ribPitch: 300,
    waterfallLip: 40,
  })
  expect(getRackPunchDeckDimensions().ligamentBetweenHolesX).toBeCloseTo(12, 6)
})

test("rackpunchdeck supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rackpunchdeck_w1050mm_d750mm_t2mm_h45mm_hole10mm_pitchx25mm_pitchy25mm_edge12mm_ribs3_ribh35mm_ribw24mm_ribpitch350mm_waterfall45mm",
  )
  expect(parsed.fn).toBe("rackpunchdeck")
  if (parsed.fn !== "rackpunchdeck") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rackPunchDeckModelPropsSchema.parse({})).toBeDefined()
})

test("rackpunchdeck rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rackpunchdeck_spec(legacy)")).toThrow()
  expect(() => parseModelString("rackpunchdeck_hole22mm_pitchx20mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  coilCradleModelPropsSchema,
  getCoilCradleDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("coilcradle resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "coilcradle_w200mm_l300mm_h80mm_rails2_railw30mm_railh20mm_wedgeangle45deg_wedget30mm_mounts4_hole8.5mm_pitchx260mm_pitchy160mm",
  )
  expect(parsed).toEqual({
    fn: "coilcradle",
    width: 200,
    length: 300,
    height: 80,
    rails: 2,
    railWidth: 30,
    railHeight: 20,
    wedgeAngle: 45,
    wedgeThickness: 30,
    mounts: 4,
    mountHoleDiameter: 8.5,
    mountPitchX: 260,
    mountPitchY: 160,
  })
  expect(getCoilCradleDimensions().wedgeRiseAboveRail).toBeCloseTo(60, 6)
})

test("coilcradle supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "coilcradle_w250mm_l360mm_h95mm_rails2_railw35mm_railh25mm_wedgeangle40deg_wedget35mm_mounts4_hole10.5mm_pitchx310mm_pitchy200mm",
  )
  expect(parsed.fn).toBe("coilcradle")
  if (parsed.fn !== "coilcradle") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(coilCradleModelPropsSchema.parse({})).toBeDefined()
})

test("coilcradle rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("coilcradle_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("coilcradle_l300mm_pitchx298mm_hole8.5mm"),
  ).toThrow()
})

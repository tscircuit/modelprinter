import { expect, test } from "bun:test"
import {
  getMagneticFixtureDimensions,
  magneticFixtureModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("magneticfixture resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "magneticfixture_l100mm_w60mm_h40mm_polew5mm_gap5mm_mounts4_hole6.6mm_pitchx80mm_pitchy40mm",
  )
  expect(parsed).toEqual({
    fn: "magneticfixture",
    length: 100,
    width: 60,
    height: 40,
    poleWidth: 5,
    poleGap: 5,
    mounts: 4,
    holeDiameter: 6.6,
    pitchX: 80,
    pitchY: 40,
  })
  expect(getMagneticFixtureDimensions().polePitch).toBeCloseTo(10, 6)
})

test("magneticfixture supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "magneticfixture_l150mm_w80mm_pitchx125mm_pitchy55mm",
  )
  expect(parsed.fn).toBe("magneticfixture")
  if (parsed.fn !== "magneticfixture") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(magneticFixtureModelPropsSchema.parse({})).toBeDefined()
})

test("magneticfixture rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("magneticfixture_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("magneticfixture_l100mm_pitchx96mm_hole6.6mm"),
  ).toThrow()
})

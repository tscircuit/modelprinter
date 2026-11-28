import { expect, test } from "bun:test"
import {
  getLouverDimensions,
  louverModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("louver resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "louver_facew300mm_faceh300mm_neckw270mm_neckh270mm_depth50mm_blades6_bladew50mm_bladet1mm_pitch40mm_angle45deg_mounts4_hole6.6mm_pitchx285mm_pitchy285mm",
  )
  expect(parsed).toEqual({
    fn: "louver",
    faceWidth: 300,
    faceHeight: 300,
    neckWidth: 270,
    neckHeight: 270,
    depth: 50,
    blades: 6,
    bladeWidth: 50,
    bladeThickness: 1,
    bladePitch: 40,
    bladeAngle: 45,
    mounts: 4,
    holeDiameter: 6.6,
    pitchX: 285,
    pitchY: 285,
  })
  expect(getLouverDimensions().flangeBorderWidth).toBeCloseTo(15, 6)
})

test("louver supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "louver_facew400mm_faceh400mm_neckw360mm_neckh360mm_blades8_pitchx380mm_pitchy380mm",
  )
  expect(parsed.fn).toBe("louver")
  if (parsed.fn !== "louver") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(louverModelPropsSchema.parse({})).toBeDefined()
})

test("louver rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("louver_spec(legacy)")).toThrow()
  expect(() => parseModelString("louver_facew300mm_neckw298mm")).toThrow()
})

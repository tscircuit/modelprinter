import { expect, test } from "bun:test"
import {
  getSphericalWasherDimensions,
  modelDefinitionSchema,
  parseModelString,
  sphericalWasherModelPropsSchema,
} from "../src"

test("sphericalwasher resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "sphericalwasher_id8.4mm_od20mm_pairh6mm_radius30mm_parts2_splitheight3mm_sphericalseat",
  )
  expect(parsed).toEqual({
    fn: "sphericalwasher",
    innerDiameter: 8.4,
    outerDiameter: 20,
    pairHeight: 6,
    sphereRadius: 30,
    parts: 2,
    splitHeight: 3,
    sphericalSeat: true,
  })
  expect(getSphericalWasherDimensions().annularBearingWidth).toBeCloseTo(5.8, 6)
})

test("sphericalwasher supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "sphericalwasher_id10.5mm_od24mm_pairh7.5mm_radius35mm_splitheight3.8mm",
  )
  expect(parsed.fn).toBe("sphericalwasher")
  if (parsed.fn !== "sphericalwasher") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(sphericalWasherModelPropsSchema.parse({})).toBeDefined()
})

test("sphericalwasher rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("sphericalwasher_spec(legacy)")).toThrow()
  expect(() => parseModelString("sphericalwasher_id21mm_od20mm")).toThrow()
})

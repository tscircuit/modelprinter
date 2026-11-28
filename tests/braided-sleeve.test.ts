import { expect, test } from "bun:test"
import {
  braidedSleeveModelPropsSchema,
  getBraidedSleeveDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("braidedsleeve resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "braidedsleeve_od12mm_id11mm_l100mm_strands16_wire0.5mm_braidangle45deg",
  )
  expect(parsed).toEqual({
    fn: "braidedsleeve",
    outerDiameter: 12,
    innerDiameter: 11,
    length: 100,
    strands: 16,
    wireDiameter: 0.5,
    braidAngle: 45,
  })
  expect(getBraidedSleeveDimensions().radialWall).toBeCloseTo(0.5, 6)
})

test("braidedsleeve supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "braidedsleeve_od20mm_id18.5mm_l150mm_strands24",
  )
  expect(parsed.fn).toBe("braidedsleeve")
  if (parsed.fn !== "braidedsleeve") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(braidedSleeveModelPropsSchema.parse({})).toBeDefined()
})

test("braidedsleeve rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("braidedsleeve_spec(legacy)")).toThrow()
  expect(() => parseModelString("braidedsleeve_od10mm_id12mm")).toThrow()
})

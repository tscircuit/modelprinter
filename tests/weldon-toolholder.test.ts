import { expect, test } from "bun:test"
import {
  getWeldonToolholderDimensions,
  modelDefinitionSchema,
  parseModelString,
  weldonToolholderModelPropsSchema,
} from "../src"

test("weldontoolholder resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "weldontoolholder_shank20mm_shankl35mm_body35mm_l90mm_bore12mm_borel40mm_sideholes1_sidem6_sidez25mm",
  )
  expect(parsed).toEqual({
    fn: "weldontoolholder",
    shankDiameter: 20,
    shankLength: 35,
    bodyDiameter: 35,
    length: 90,
    boreDiameter: 12,
    boreDepth: 40,
    sideHoles: 1,
    sideThreadDiameter: 6,
    sideHoleZ: 25,
  })
  expect(getWeldonToolholderDimensions().noseWallThickness).toBeCloseTo(11.5, 6)
})

test("weldontoolholder supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "weldontoolholder_shank25mm_body42mm_bore16mm_l110mm_sidem10",
  )
  expect(parsed.fn).toBe("weldontoolholder")
  if (parsed.fn !== "weldontoolholder") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(weldonToolholderModelPropsSchema.parse({})).toBeDefined()
})

test("weldontoolholder rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("weldontoolholder_spec(legacy)")).toThrow()
  expect(() => parseModelString("weldontoolholder_body30mm_bore32mm")).toThrow()
})

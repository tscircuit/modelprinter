import { expect, test } from "bun:test"
import {
  getUCupPistonSealDimensions,
  modelDefinitionSchema,
  parseModelString,
  uCupPistonSealModelPropsSchema,
} from "../src"

test("ucuppistonseal resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ucuppistonseal_id20mm_od30mm_h6mm_groovedepth4mm_lipt1mm_outwardlip",
  )
  expect(parsed).toEqual({
    fn: "ucuppistonseal",
    innerDiameter: 20,
    outerDiameter: 30,
    height: 6,
    grooveDepth: 4,
    lipThickness: 1,
    outwardLip: true,
  })
  expect(getUCupPistonSealDimensions().radialCrossSection).toBeCloseTo(5, 6)
})

test("ucuppistonseal supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ucuppistonseal_id25mm_od35mm_h7mm_groovedepth4.5mm",
  )
  expect(parsed.fn).toBe("ucuppistonseal")
  if (parsed.fn !== "ucuppistonseal") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(uCupPistonSealModelPropsSchema.parse({})).toBeDefined()
})

test("ucuppistonseal rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("ucuppistonseal_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("ucuppistonseal_id28mm_od30mm_lipt1mm"),
  ).toThrow()
})

import { expect, test } from "bun:test"
import {
  getUCupRodSealDimensions,
  modelDefinitionSchema,
  parseModelString,
  uCupRodSealModelPropsSchema,
} from "../src"

test("ucuprodseal resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ucuprodseal_id12mm_od20mm_h6mm_groovedepth4mm_lipt1mm_inwardlip",
  )
  expect(parsed).toEqual({
    fn: "ucuprodseal",
    innerDiameter: 12,
    outerDiameter: 20,
    height: 6,
    grooveDepth: 4,
    lipThickness: 1,
    inwardLip: true,
  })
  expect(getUCupRodSealDimensions().radialCrossSection).toBeCloseTo(4, 6)
})

test("ucuprodseal supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ucuprodseal_id16mm_od24mm_h7mm_groovedepth4.5mm",
  )
  expect(parsed.fn).toBe("ucuprodseal")
  if (parsed.fn !== "ucuprodseal") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(uCupRodSealModelPropsSchema.parse({})).toBeDefined()
})

test("ucuprodseal rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("ucuprodseal_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("ucuprodseal_id18mm_od20mm_lipt1.5mm"),
  ).toThrow()
})

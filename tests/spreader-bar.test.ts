import { expect, test } from "bun:test"
import {
  getSpreaderBarDimensions,
  modelDefinitionSchema,
  parseModelString,
  spreaderBarModelPropsSchema,
} from "../src"

test("spreaderbar resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "spreaderbar_span1500mm_od80mm_wall6mm_endplates15mm_upperhole30mm_lowerhole30mm_lugw60mm_lugh100mm_holepitch60mm",
  )
  expect(parsed).toEqual({
    fn: "spreaderbar",
    span: 1500,
    outerDiameter: 80,
    wallThickness: 6,
    endPlateThickness: 15,
    upperHoleDiameter: 30,
    lowerHoleDiameter: 30,
    lugWidth: 60,
    lugHeight: 100,
    holePitch: 60,
  })
  expect(getSpreaderBarDimensions().tubeInnerDiameter).toBeCloseTo(68, 6)
})

test("spreaderbar supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "spreaderbar_span2000mm_od100mm_wall8mm_lugw75mm_lugh120mm",
  )
  expect(parsed.fn).toBe("spreaderbar")
  if (parsed.fn !== "spreaderbar") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(spreaderBarModelPropsSchema.parse({})).toBeDefined()
})

test("spreaderbar rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("spreaderbar_spec(legacy)")).toThrow()
  expect(() => parseModelString("spreaderbar_od80mm_wall45mm")).toThrow()
})

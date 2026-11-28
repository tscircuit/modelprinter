import { expect, test } from "bun:test"
import {
  getStemGlideDimensions,
  modelDefinitionSchema,
  parseModelString,
  stemGlideModelPropsSchema,
} from "../src"

test("stemglide resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "stemglide_od25mm_padh5mm_stemod8mm_steml20mm_barbs3_barbod8.5mm",
  )
  expect(parsed).toEqual({
    fn: "stemglide",
    padOuterDiameter: 25,
    padHeight: 5,
    stemOuterDiameter: 8,
    stemLength: 20,
    barbs: 3,
    barbOuterDiameter: 8.5,
  })
  expect(getStemGlideDimensions().overallHeight).toBeCloseTo(25, 6)
})

test("stemglide supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "stemglide_od32mm_stemod10mm_barbod10.8mm_barbs4",
  )
  expect(parsed.fn).toBe("stemglide")
  if (parsed.fn !== "stemglide") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(stemGlideModelPropsSchema.parse({})).toBeDefined()
})

test("stemglide rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("stemglide_spec(legacy)")).toThrow()
  expect(() => parseModelString("stemglide_stemod10mm_barbod9mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  getInlineWaterFilterDimensions,
  inlineWaterFilterModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("inlinewaterfilter resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "inlinewaterfilter_hoseid6mm_bodyod35mm_l100mm_ends(barb,barb)_housing(weldedcaps)_filter(radialcartridge)_barbod7mm_capl10mm",
  )
  expect(parsed).toEqual({
    fn: "inlinewaterfilter",
    hoseInnerDiameter: 6,
    canisterOuterDiameter: 35,
    overallLength: 100,
    ends: ["barb", "barb"],
    housingConstruction: "weldedcaps",
    elementTopology: "radialcartridge",
    barbOuterDiameter: 7,
    endCapLength: 10,
  })
  expect(
    getInlineWaterFilterDimensions().activeCanisterBarrelLength,
  ).toBeCloseTo(80, 6)
})

test("inlinewaterfilter supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "inlinewaterfilter_hoseid8mm_bodyod45mm_l125mm_ends(barb,barb)_housing(weldedcaps)_filter(radialcartridge)_barbod9.2mm_capl12mm",
  )
  expect(parsed.fn).toBe("inlinewaterfilter")
  if (parsed.fn !== "inlinewaterfilter") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(inlineWaterFilterModelPropsSchema.parse({})).toBeDefined()
})

test("inlinewaterfilter rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("inlinewaterfilter_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("inlinewaterfilter_bodyod10mm_barbod12mm"),
  ).toThrow()
})

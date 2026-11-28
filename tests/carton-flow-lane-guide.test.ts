import { expect, test } from "bun:test"
import {
  cartonFlowLaneGuideModelPropsSchema,
  getCartonFlowLaneGuideDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("cartonflowlaneguide resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "cartonflowlaneguide_l600mm_h100mm_t2mm_basew30mm_entryw60mm_entryl50mm_hooks2_hookw6mm_hookd10mm_hookthroat3mm",
  )
  expect(parsed).toEqual({
    fn: "cartonflowlaneguide",
    length: 600,
    height: 100,
    thickness: 2,
    baseWidth: 30,
    entryWidth: 60,
    entryLength: 50,
    hooks: 2,
    hookWidth: 6,
    hookDepth: 10,
    hookThroat: 3,
  })
  expect(getCartonFlowLaneGuideDimensions().straightGuideRunLength).toBeCloseTo(
    550,
    6,
  )
})

test("cartonflowlaneguide supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "cartonflowlaneguide_l900mm_h120mm_entryw75mm_entryl65mm",
  )
  expect(parsed.fn).toBe("cartonflowlaneguide")
  if (parsed.fn !== "cartonflowlaneguide") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(cartonFlowLaneGuideModelPropsSchema.parse({})).toBeDefined()
})

test("cartonflowlaneguide rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("cartonflowlaneguide_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("cartonflowlaneguide_basew30mm_entryw20mm"),
  ).toThrow()
})

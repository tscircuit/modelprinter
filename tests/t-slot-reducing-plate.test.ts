import { expect, test } from "bun:test"
import {
  getTSlotReducingPlateDimensions,
  modelDefinitionSchema,
  parseModelString,
  tSlotReducingPlateModelPropsSchema,
} from "../src"

test("tslotreducingplate resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "tslotreducingplate_w60mm_h40mm_t5mm_step3mm_smallhp20mm_largehp40mm_hole5mm",
  )
  expect(parsed).toEqual({
    fn: "tslotreducingplate",
    width: 60,
    height: 40,
    thickness: 5,
    stepDepth: 3,
    smallHolePitch: 20,
    largeHolePitch: 40,
    holeDiameter: 5,
  })
  expect(getTSlotReducingPlateDimensions().reducedWebThickness).toBeCloseTo(
    2,
    6,
  )
})

test("tslotreducingplate supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "tslotreducingplate_w80mm_h50mm_t6mm_smallhp30mm_largehp60mm",
  )
  expect(parsed.fn).toBe("tslotreducingplate")
  if (parsed.fn !== "tslotreducingplate") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(tSlotReducingPlateModelPropsSchema.parse({})).toBeDefined()
})

test("tslotreducingplate rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("tslotreducingplate_spec(legacy)")).toThrow()
  expect(() => parseModelString("tslotreducingplate_t5mm_step4.5mm")).toThrow()
})

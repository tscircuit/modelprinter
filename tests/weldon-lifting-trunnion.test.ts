import { expect, test } from "bun:test"
import {
  getWeldonLiftingTrunnionDimensions,
  modelDefinitionSchema,
  parseModelString,
  weldonLiftingTrunnionModelPropsSchema,
} from "../src"

test("weldonliftingtrunnion resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "weldonliftingtrunnion_pin50mm_pinl100mm_cap70mm_capt15mm_saddlew150mm_saddleh120mm_saddlet12mm_saddler300mm",
  )
  expect(parsed).toEqual({
    fn: "weldonliftingtrunnion",
    pinDiameter: 50,
    pinLength: 100,
    capDiameter: 70,
    capThickness: 15,
    saddleWidth: 150,
    saddleHeight: 120,
    saddleThickness: 12,
    saddleRadius: 300,
  })
  expect(getWeldonLiftingTrunnionDimensions().capRadialLip).toBeCloseTo(10, 6)
})

test("weldonliftingtrunnion supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "weldonliftingtrunnion_pin65mm_pinl120mm_cap90mm_saddlew180mm_saddler400mm",
  )
  expect(parsed.fn).toBe("weldonliftingtrunnion")
  if (parsed.fn !== "weldonliftingtrunnion") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(weldonLiftingTrunnionModelPropsSchema.parse({})).toBeDefined()
})

test("weldonliftingtrunnion rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("weldonliftingtrunnion_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("weldonliftingtrunnion_pin50mm_cap45mm"),
  ).toThrow()
})

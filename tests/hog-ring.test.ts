import { expect, test } from "bun:test"
import {
  getHogRingDimensions,
  hogRingModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("hogring resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "hogring_wire2mm_w15mm_h12mm_gap8mm_cform_pointedtips_openstate",
  )
  expect(parsed).toEqual({
    fn: "hogring",
    wireDiameter: 2,
    width: 15,
    height: 12,
    entryGap: 8,
    cForm: true,
    pointedTips: true,
    openState: true,
  })
  expect(getHogRingDimensions().innerClearSpan).toBeCloseTo(11, 6)
})

test("hogring supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString("hogring_wire2.5mm_w20mm_h16mm_gap10mm")
  expect(parsed.fn).toBe("hogring")
  if (parsed.fn !== "hogring") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(hogRingModelPropsSchema.parse({})).toBeDefined()
})

test("hogring rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("hogring_spec(legacy)")).toThrow()
  expect(() => parseModelString("hogring_wire2mm_w15mm_gap14mm")).toThrow()
})

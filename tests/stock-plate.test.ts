import { expect, test } from "bun:test"
import {
  getStockPlateDimensions,
  modelDefinitionSchema,
  parseModelString,
  stockPlateModelPropsSchema,
} from "../src"

test("stockplate resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString("stockplate_l100mm_w80mm_t12mm_edger0mm")
  expect(parsed).toEqual({
    fn: "stockplate",
    length: 100,
    width: 80,
    thickness: 12,
    edgeRadius: 0,
  })
  expect(getStockPlateDimensions().flatTopSpanWidth).toBeCloseTo(80, 6)
})

test("stockplate supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString("stockplate_l150mm_w100mm_t16mm_edger2mm")
  expect(parsed.fn).toBe("stockplate")
  if (parsed.fn !== "stockplate") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(stockPlateModelPropsSchema.parse({})).toBeDefined()
})

test("stockplate rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("stockplate_unknownselector(bad)")).toThrow()
  expect(() =>
    parseModelString("stockplate_l100mm_w80mm_t12mm_edger7mm"),
  ).toThrow()
})

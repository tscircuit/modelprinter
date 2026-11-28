import { expect, test } from "bun:test"
import {
  expandedMetalModelPropsSchema,
  getExpandedMetalDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("expandedmetal resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "expandedmetal_l200mm_w100mm_t1mm_longdiag12mm_shortdiag6mm_strandw1mm_raised0mm",
  )
  expect(parsed).toEqual({
    fn: "expandedmetal",
    length: 200,
    width: 100,
    sheetThickness: 1,
    longDiagonal: 12,
    shortDiagonal: 6,
    strandWidth: 1,
    raisedOffset: 0,
  })
  expect(getExpandedMetalDimensions().clearShortOpening).toBeCloseTo(4, 6)
})

test("expandedmetal supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "expandedmetal_l300mm_w150mm_t1.5mm_longdiag16mm_shortdiag8mm_strandw1.5mm_raised0.8mm",
  )
  expect(parsed.fn).toBe("expandedmetal")
  if (parsed.fn !== "expandedmetal") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(expandedMetalModelPropsSchema.parse({})).toBeDefined()
})

test("expandedmetal rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("expandedmetal_unknownselector(bad)")).toThrow()
  expect(() =>
    parseModelString("expandedmetal_shortdiag6mm_strandw4mm"),
  ).toThrow()
})

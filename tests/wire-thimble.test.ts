import { expect, test } from "bun:test"
import {
  getWireThimbleDimensions,
  modelDefinitionSchema,
  parseModelString,
  wireThimbleModelPropsSchema,
} from "../src"

test("wirethimble resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "wirethimble_l60mm_w35mm_t2mm_groovew6mm_groover3mm_noser6mm_crownr14mm",
  )
  expect(parsed).toEqual({
    fn: "wirethimble",
    length: 60,
    width: 35,
    sheetThickness: 2,
    grooveWidth: 6,
    grooveRadius: 3,
    noseRadius: 6,
    crownRadius: 14,
  })
  expect(getWireThimbleDimensions().innerEyeSpan).toBeCloseTo(28, 6)
})

test("wirethimble supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "wirethimble_l80mm_w46mm_groovew8mm_groover4mm_crownr18mm",
  )
  expect(parsed.fn).toBe("wirethimble")
  if (parsed.fn !== "wirethimble") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(wireThimbleModelPropsSchema.parse({})).toBeDefined()
})

test("wirethimble rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("wirethimble_spec(legacy)")).toThrow()
  expect(() => parseModelString("wirethimble_w35mm_crownr20mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  getSquareTubeDimensions,
  modelDefinitionSchema,
  parseModelString,
  squareTubeModelPropsSchema,
} from "../src"

test("squaretube resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "squaretube_w25mm_wall2mm_l200mm_outerr4mm_innerr2mm",
  )
  expect(parsed).toEqual({
    fn: "squaretube",
    outerWidth: 25,
    wallThickness: 2,
    length: 200,
    outerCornerRadius: 4,
    innerCornerRadius: 2,
  })
  expect(getSquareTubeDimensions().innerBoreWidth).toBeCloseTo(21, 6)
})

test("squaretube supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "squaretube_w40mm_wall3mm_l300mm_outerr6mm_innerr3mm",
  )
  expect(parsed.fn).toBe("squaretube")
  if (parsed.fn !== "squaretube") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(squareTubeModelPropsSchema.parse({})).toBeDefined()
})

test("squaretube rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("squaretube_spec(legacy)")).toThrow()
  expect(() => parseModelString("squaretube_w25mm_wall14mm")).toThrow()
})

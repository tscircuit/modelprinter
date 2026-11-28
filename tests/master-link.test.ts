import { expect, test } from "bun:test"
import {
  getMasterLinkDimensions,
  masterLinkModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("masterlink resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "masterlink_outerl120mm_outerw70mm_stock16mm_racetrack",
  )
  expect(parsed).toEqual({
    fn: "masterlink",
    outerLength: 120,
    outerWidth: 70,
    stockDiameter: 16,
    racetrack: true,
  })
  expect(getMasterLinkDimensions().innerClearWidth).toBeCloseTo(38, 6)
})

test("masterlink supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString("masterlink_outerl160mm_outerw90mm_stock20mm")
  expect(parsed.fn).toBe("masterlink")
  if (parsed.fn !== "masterlink") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(masterLinkModelPropsSchema.parse({})).toBeDefined()
})

test("masterlink rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("masterlink_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("masterlink_outerl120mm_outerw50mm_stock26mm"),
  ).toThrow()
})

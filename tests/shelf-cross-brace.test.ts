import { expect, test } from "bun:test"
import {
  getShelfCrossBraceDimensions,
  modelDefinitionSchema,
  parseModelString,
  shelfCrossBraceModelPropsSchema,
} from "../src"

test("shelfcrossbrace resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "shelfcrossbrace_w900mm_h1200mm_bar20mm_t2mm_pivot6mm_hooks4_hookw8mm_hookdepth6mm_hookthroat3mm",
  )
  expect(parsed).toEqual({
    fn: "shelfcrossbrace",
    bayWidth: 900,
    bayHeight: 1200,
    strapWidth: 20,
    strapThickness: 2,
    pivotHoleDiameter: 6,
    hooks: 4,
    hookWidth: 8,
    hookDepth: 6,
    hookThroat: 3,
  })
  expect(getShelfCrossBraceDimensions().diagonalCenterSpan).toBeCloseTo(1500, 6)
})

test("shelfcrossbrace supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "shelfcrossbrace_w1000mm_h1500mm_bar25mm_t2.5mm_pivot8mm_hooks4_hookw10mm_hookdepth8mm_hookthroat3.5mm",
  )
  expect(parsed.fn).toBe("shelfcrossbrace")
  if (parsed.fn !== "shelfcrossbrace") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(shelfCrossBraceModelPropsSchema.parse({})).toBeDefined()
})

test("shelfcrossbrace rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("shelfcrossbrace_spec(legacy)")).toThrow()
  expect(() => parseModelString("shelfcrossbrace_bar20mm_pivot20mm")).toThrow()
})

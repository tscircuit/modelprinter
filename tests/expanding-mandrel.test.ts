import { expect, test } from "bun:test"
import {
  expandingMandrelModelPropsSchema,
  getExpandingMandrelDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("expandingmandrel resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "expandingmandrel_shank20mm_shankl40mm_l120mm_gripod30mm_gripl40mm_segments6_slotw1mm_conehalfangle12deg_conel30mm_drawm8",
  )
  expect(parsed).toEqual({
    fn: "expandingmandrel",
    shankDiameter: 20,
    shankLength: 40,
    length: 120,
    gripOuterDiameter: 30,
    gripLength: 40,
    segments: 6,
    slotWidth: 1,
    coneHalfAngle: 12,
    coneLength: 30,
    drawThreadDiameter: 8,
  })
  expect(getExpandingMandrelDimensions().workingBodyLength).toBeCloseTo(80, 6)
})

test("expandingmandrel supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "expandingmandrel_shank25mm_gripod40mm_l150mm_segments8_drawm10",
  )
  expect(parsed.fn).toBe("expandingmandrel")
  if (parsed.fn !== "expandingmandrel") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(expandingMandrelModelPropsSchema.parse({})).toBeDefined()
})

test("expandingmandrel rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("expandingmandrel_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("expandingmandrel_gripod14mm_drawm16"),
  ).toThrow()
})

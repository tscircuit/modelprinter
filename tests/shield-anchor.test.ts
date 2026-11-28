import { expect, test } from "bun:test"
import {
  getShieldAnchorDimensions,
  modelDefinitionSchema,
  parseModelString,
  shieldAnchorModelPropsSchema,
} from "../src"

test("shieldanchor resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "shieldanchor_threadd8mm_od14mm_l40mm_segments2_wall2mm_threaddepth12mm_coneod12mm_conel10mm_unset",
  )
  expect(parsed).toEqual({
    fn: "shieldanchor",
    threadDiameter: 8,
    outerDiameter: 14,
    overallLength: 40,
    segments: 2,
    shellWall: 2,
    threadDepth: 12,
    coneOuterDiameter: 12,
    coneLength: 10,
    unset: true,
  })
  expect(getShieldAnchorDimensions().shellInnerBore).toBeCloseTo(10, 6)
})

test("shieldanchor supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "shieldanchor_threadd10mm_od18mm_l50mm_segments2_wall2.5mm_threaddepth15mm_coneod15mm_conel12mm",
  )
  expect(parsed.fn).toBe("shieldanchor")
  if (parsed.fn !== "shieldanchor") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(shieldAnchorModelPropsSchema.parse({})).toBeDefined()
})

test("shieldanchor rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("shieldanchor_spec(legacy)")).toThrow()
  expect(() => parseModelString("shieldanchor_od14mm_coneod15mm")).toThrow()
})

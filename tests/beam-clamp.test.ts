import { expect, test } from "bun:test"
import {
  beamClampModelPropsSchema,
  getBeamClampDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("beamclamp resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "beamclamp_beamw100mm_beamt15mm_w80mm_h120mm_jawt12mm_hookd20mm_adjusterd16mm_eye20mm",
  )
  expect(parsed).toEqual({
    fn: "beamclamp",
    beamWidth: 100,
    beamFlangeThickness: 15,
    bodyWidth: 80,
    height: 120,
    jawThickness: 12,
    hookDepth: 20,
    adjusterDiameter: 16,
    eyeDiameter: 20,
  })
  expect(getBeamClampDimensions().totalJawSpan).toBeCloseTo(140, 6)
})

test("beamclamp supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "beamclamp_beamw150mm_beamt20mm_w95mm_h145mm_eye25mm",
  )
  expect(parsed.fn).toBe("beamclamp")
  if (parsed.fn !== "beamclamp") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(beamClampModelPropsSchema.parse({})).toBeDefined()
})

test("beamclamp rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("beamclamp_spec(legacy)")).toThrow()
  expect(() => parseModelString("beamclamp_w30mm_eye32mm")).toThrow()
})

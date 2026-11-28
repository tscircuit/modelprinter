import { expect, test } from "bun:test"
import {
  getRivnutDimensions,
  modelDefinitionSchema,
  parseModelString,
  rivnutModelPropsSchema,
} from "../src"

test("rivnut resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rivnut_spec(custom)_m4_od6mm_l11mm_flangeod9mm_flangeh1mm_wall0.8mm_threadl5mm_body(round)_end(open)_state(unset)",
  )
  expect(parsed).toEqual({
    fn: "rivnut",
    spec: "custom",
    threadDiameter: 4,
    bodyOuterDiameter: 6,
    overallLength: 11,
    flangeOuterDiameter: 9,
    flangeHeight: 1,
    gripWallThickness: 0.8,
    threadLength: 5,
    bodyProfile: "round",
    endStyle: "open",
    installedState: "unset",
  })
  expect(getRivnutDimensions().collapsibleZoneLength).toBeCloseTo(5, 6)
})

test("rivnut supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rivnut_spec(custom)_m5_od7mm_l13mm_flangeod10mm_flangeh1.2mm_wall0.9mm_threadl6mm_body(hex)_end(closed)_state(unset)",
  )
  expect(parsed.fn).toBe("rivnut")
  if (parsed.fn !== "rivnut") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rivnutModelPropsSchema.parse({})).toBeDefined()
})

test("rivnut rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("rivnut_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("rivnut_od6mm_flangeod5.5mm")).toThrow()
})

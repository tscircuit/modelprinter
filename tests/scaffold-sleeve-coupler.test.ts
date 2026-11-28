import { expect, test } from "bun:test"
import {
  getScaffoldSleeveCouplerDimensions,
  modelDefinitionSchema,
  parseModelString,
  scaffoldSleeveCouplerModelPropsSchema,
} from "../src"

test("scaffoldsleevecoupler resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "scaffoldsleevecoupler_id48.3mm_wall4mm_l200mm_gap4mm_gates2_gatew25mm_gatepitch120mm_hingepin8mm_m12",
  )
  expect(parsed).toEqual({
    fn: "scaffoldsleevecoupler",
    innerDiameter: 48.3,
    wallThickness: 4,
    length: 200,
    splitGap: 4,
    gates: 2,
    gateWidth: 25,
    gatePitch: 120,
    hingePinDiameter: 8,
    clampThreadDiameter: 12,
  })
  expect(getScaffoldSleeveCouplerDimensions().outerDiameter).toBeCloseTo(
    56.3,
    6,
  )
})

test("scaffoldsleevecoupler supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "scaffoldsleevecoupler_id60.3mm_wall5mm_l240mm_gatepitch140mm",
  )
  expect(parsed.fn).toBe("scaffoldsleevecoupler")
  if (parsed.fn !== "scaffoldsleevecoupler") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(scaffoldSleeveCouplerModelPropsSchema.parse({})).toBeDefined()
})

test("scaffoldsleevecoupler rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("scaffoldsleevecoupler_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("scaffoldsleevecoupler_l200mm_gatew40mm_gatepitch180mm"),
  ).toThrow()
})

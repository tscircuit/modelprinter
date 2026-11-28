import { expect, test } from "bun:test"
import {
  getRotaryShaftSealDimensions,
  modelDefinitionSchema,
  parseModelString,
  rotaryShaftSealModelPropsSchema,
} from "../src"

test("rotaryshaftseal resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rotaryshaftseal_id12mm_od25mm_h7mm_caset0.8mm_lipod16mm_garterspring",
  )
  expect(parsed).toEqual({
    fn: "rotaryshaftseal",
    innerDiameter: 12,
    outerDiameter: 25,
    height: 7,
    caseThickness: 0.8,
    lipOuterDiameter: 16,
    garterSpring: true,
  })
  expect(getRotaryShaftSealDimensions().elastomerRadialCavity).toBeCloseTo(
    3.6999999999999993,
    6,
  )
})

test("rotaryshaftseal supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rotaryshaftseal_id15mm_od30mm_h7mm_lipod20mm",
  )
  expect(parsed.fn).toBe("rotaryshaftseal")
  if (parsed.fn !== "rotaryshaftseal") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rotaryShaftSealModelPropsSchema.parse({})).toBeDefined()
})

test("rotaryshaftseal rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rotaryshaftseal_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("rotaryshaftseal_id12mm_od25mm_lipod26mm"),
  ).toThrow()
})

import { expect, test } from "bun:test"
import {
  getPullSolenoidDimensions,
  modelDefinitionSchema,
  parseModelString,
  pullSolenoidModelPropsSchema,
} from "../src"

test("pullsolenoid resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pullsolenoid_w25mm_h25mm_l50mm_plungerd10mm_stroke10mm_holepitch30mm_threadd3mm_eyebore4mm_sideholes2",
  )
  expect(parsed).toEqual({
    fn: "pullsolenoid",
    width: 25,
    height: 25,
    length: 50,
    plungerDiameter: 10,
    stroke: 10,
    holePitch: 30,
    threadDiameter: 3,
    eyeBoreDiameter: 4,
    sideHoles: 2,
  })
  expect(getPullSolenoidDimensions().extendedOverallLength).toBeCloseTo(60, 6)
})

test("pullsolenoid supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pullsolenoid_w30mm_h30mm_l60mm_plungerd12mm_holepitch38mm",
  )
  expect(parsed.fn).toBe("pullsolenoid")
  if (parsed.fn !== "pullsolenoid") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pullSolenoidModelPropsSchema.parse({})).toBeDefined()
})

test("pullsolenoid rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("pullsolenoid_spec(legacy)")).toThrow()
  expect(() => parseModelString("pullsolenoid_w25mm_plungerd24mm")).toThrow()
})

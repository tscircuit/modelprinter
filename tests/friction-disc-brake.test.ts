import { expect, test } from "bun:test"
import {
  frictionDiscBrakeModelPropsSchema,
  getFrictionDiscBrakeDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("frictiondiscbrake resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "frictiondiscbrake_discd100mm_thickness5mm_caliperw55mm_holepitch40mm_holed6mm_rotorpcd50mm_rotorholes4_calipermount",
  )
  expect(parsed).toEqual({
    fn: "frictiondiscbrake",
    discDiameter: 100,
    thickness: 5,
    caliperWidth: 55,
    holePitch: 40,
    holeDiameter: 6,
    rotorBoltPcd: 50,
    rotorHoles: 4,
    caliperMount: true,
  })
  expect(getFrictionDiscBrakeDimensions().brakingTrackRadialWidth).toBeCloseTo(
    22,
    6,
  )
})

test("frictiondiscbrake supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "frictiondiscbrake_discd140mm_thickness6mm_caliperw65mm_rotorpcd65mm",
  )
  expect(parsed.fn).toBe("frictiondiscbrake")
  if (parsed.fn !== "frictiondiscbrake") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(frictionDiscBrakeModelPropsSchema.parse({})).toBeDefined()
})

test("frictiondiscbrake rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("frictiondiscbrake_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("frictiondiscbrake_discd100mm_rotorpcd98mm_holed6mm"),
  ).toThrow()
})

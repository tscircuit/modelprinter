import { expect, test } from "bun:test"
import {
  eyeBoltModelPropsSchema,
  getEyeBoltDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("eyebolt resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "eyebolt_spec(custom)_m6_l25mm_thread(full)_eyeid15mm_eyewire4mm_shoulderod10mm_shoulderh3mm_eye(closed)_plane(axial)",
  )
  expect(parsed).toEqual({
    fn: "eyebolt",
    spec: "custom",
    threadDiameter: 6,
    studLength: 25,
    threadCoverage: "full",
    eyeInnerDiameter: 15,
    eyeSectionDiameter: 4,
    shoulderOuterDiameter: 10,
    shoulderHeight: 3,
    eyeClosure: "closed",
    eyeOrientationPlane: "axial",
  })
  expect(getEyeBoltDimensions().eyeOuterDiameter).toBeCloseTo(23, 6)
})

test("eyebolt supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "eyebolt_spec(custom)_m8_l32mm_thread(full)_eyeid20mm_eyewire5.5mm_shoulderod14mm_shoulderh4mm_eye(closed)_plane(axial)",
  )
  expect(parsed.fn).toBe("eyebolt")
  if (parsed.fn !== "eyebolt") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(eyeBoltModelPropsSchema.parse({})).toBeDefined()
})

test("eyebolt rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("eyebolt_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("eyebolt_m12_shoulderod10mm")).toThrow()
})

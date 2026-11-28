import { expect, test } from "bun:test"
import {
  getLiftingBeamDimensions,
  liftingBeamModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("liftingbeam resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "liftingbeam_span1000mm_beamh150mm_beamw60mm_web8mm_flange10mm_upperhole25mm_lowerholes2_lowerhole25mm_lowerpitch900mm_lugt15mm_lugh60mm",
  )
  expect(parsed).toEqual({
    fn: "liftingbeam",
    span: 1000,
    beamHeight: 150,
    beamWidth: 60,
    webThickness: 8,
    flangeThickness: 10,
    upperHoleDiameter: 25,
    lowerHoles: 2,
    lowerHoleDiameter: 25,
    lowerPitch: 900,
    lugThickness: 15,
    lugHeight: 60,
  })
  expect(getLiftingBeamDimensions().overallEnvelopeHeight).toBeCloseTo(270, 6)
})

test("liftingbeam supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "liftingbeam_span1500mm_lowerpitch1350mm_beamh180mm_beamw80mm",
  )
  expect(parsed.fn).toBe("liftingbeam")
  if (parsed.fn !== "liftingbeam") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(liftingBeamModelPropsSchema.parse({})).toBeDefined()
})

test("liftingbeam rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("liftingbeam_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("liftingbeam_span1000mm_lowerpitch990mm_lowerhole25mm"),
  ).toThrow()
})

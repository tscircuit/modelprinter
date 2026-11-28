import { expect, test } from "bun:test"
import {
  festoonEndClampModelPropsSchema,
  getFestoonEndClampDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("festoonendclamp resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "festoonendclamp_trackw40mm_trackh30mm_clipwall4mm_w100mm_h90mm_cablew60mm_saddler30mm_clamps2_clampm6_pitch40mm_mountm8",
  )
  expect(parsed).toEqual({
    fn: "festoonendclamp",
    trackWidth: 40,
    trackHeight: 30,
    clipWallThickness: 4,
    overallWidth: 100,
    overallHeight: 90,
    cableWindowWidth: 60,
    saddleRadius: 30,
    clamps: 2,
    clampThreadDiameter: 6,
    clampPitch: 40,
    mountThreadDiameter: 8,
  })
  expect(getFestoonEndClampDimensions().outerTrackCollarWidth).toBeCloseTo(
    48,
    6,
  )
})

test("festoonendclamp supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "festoonendclamp_trackw50mm_w120mm_cablew75mm_pitch50mm",
  )
  expect(parsed.fn).toBe("festoonendclamp")
  if (parsed.fn !== "festoonendclamp") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(festoonEndClampModelPropsSchema.parse({})).toBeDefined()
})

test("festoonendclamp rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("festoonendclamp_spec(legacy)")).toThrow()
  expect(() => parseModelString("festoonendclamp_w100mm_cablew105mm")).toThrow()
})

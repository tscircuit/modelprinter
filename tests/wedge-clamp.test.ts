import { expect, test } from "bun:test"
import {
  getWedgeClampDimensions,
  modelDefinitionSchema,
  parseModelString,
  wedgeClampModelPropsSchema,
} from "../src"

test("wedgeclamp resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "wedgeclamp_l60mm_w40mm_h20mm_travel5mm_wedgeangle15deg_jaww15mm_jawh15mm_drivem6_mounts2_hole6.6mm_pitch40mm",
  )
  expect(parsed).toEqual({
    fn: "wedgeclamp",
    length: 60,
    width: 40,
    height: 20,
    jawTravel: 5,
    wedgeAngle: 15,
    jawWidth: 15,
    jawHeight: 15,
    driveThreadDiameter: 6,
    mounts: 2,
    holeDiameter: 6.6,
    mountPitch: 40,
  })
  expect(getWedgeClampDimensions().centerWedgePocketSpan).toBeCloseTo(30, 6)
})

test("wedgeclamp supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "wedgeclamp_l75mm_w48mm_h24mm_jaww18mm_pitch52mm",
  )
  expect(parsed.fn).toBe("wedgeclamp")
  if (parsed.fn !== "wedgeclamp") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(wedgeClampModelPropsSchema.parse({})).toBeDefined()
})

test("wedgeclamp rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("wedgeclamp_spec(legacy)")).toThrow()
  expect(() => parseModelString("wedgeclamp_l60mm_jaww32mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  getToolChangeGripperDimensions,
  modelDefinitionSchema,
  parseModelString,
  toolChangeGripperModelPropsSchema,
} from "../src"

test("toolchangegripper resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "toolchangegripper_span65mm_h50mm_t10mm_seatid63mm_wrapangle180deg_groovew5mm_grooved3mm_mounts2_hole6.6mm_pitch30mm",
  )
  expect(parsed).toEqual({
    fn: "toolchangegripper",
    jawSpan: 65,
    overallHeight: 50,
    plateThickness: 10,
    seatInnerDiameter: 63,
    wrapAngle: 180,
    grooveWidth: 5,
    grooveDepth: 3,
    mounts: 2,
    mountHoleDiameter: 6.6,
    mountPitch: 30,
  })
  expect(getToolChangeGripperDimensions().engagedRidgeDiameter).toBeCloseTo(
    57,
    6,
  )
})

test("toolchangegripper supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "toolchangegripper_span80mm_h60mm_t12mm_seatid75mm_wrapangle180deg_groovew6mm_grooved3.5mm_mounts2_hole8.5mm_pitch38mm",
  )
  expect(parsed.fn).toBe("toolchangegripper")
  if (parsed.fn !== "toolchangegripper") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(toolChangeGripperModelPropsSchema.parse({})).toBeDefined()
})

test("toolchangegripper rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("toolchangegripper_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("toolchangegripper_t10mm_groovew12mm"),
  ).toThrow()
})

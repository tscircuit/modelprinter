import { expect, test } from "bun:test"
import {
  getPinchValveDimensions,
  modelDefinitionSchema,
  parseModelString,
  pinchValveModelPropsSchema,
} from "../src"

test("pinchvalve resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pinchvalve_hoseod16mm_l70mm_w40mm_bodyh60mm_channelid18mm_holes2_holep50mm_holed5mm_knobod25mm_screwplunger",
  )
  expect(parsed).toEqual({
    fn: "pinchvalve",
    hoseOuterDiameter: 16,
    length: 70,
    width: 40,
    bodyHeight: 60,
    tubeChannelDiameter: 18,
    mountHoles: 2,
    holePitch: 50,
    mountHoleDiameter: 5,
    knobOuterDiameter: 25,
    screwPlunger: true,
  })
  expect(getPinchValveDimensions().radialTubeClearance).toBeCloseTo(1, 6)
})

test("pinchvalve supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pinchvalve_hoseod20mm_l85mm_w48mm_bodyh72mm_channelid22mm_holes2_holep62mm_holed6mm_knobod30mm",
  )
  expect(parsed.fn).toBe("pinchvalve")
  if (parsed.fn !== "pinchvalve") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pinchValveModelPropsSchema.parse({})).toBeDefined()
})

test("pinchvalve rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("pinchvalve_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("pinchvalve_hoseod19mm_channelid18mm"),
  ).toThrow()
})

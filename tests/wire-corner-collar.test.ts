import { expect, test } from "bun:test"
import {
  getWireCornerCollarDimensions,
  modelDefinitionSchema,
  parseModelString,
  wireCornerCollarModelPropsSchema,
} from "../src"

test("wirecornercollar resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "wirecornercollar_bottomid35mm_topid33mm_h30mm_wall2mm_arms2_arml60mm_wired5mm_armangle90deg_armz15mm",
  )
  expect(parsed).toEqual({
    fn: "wirecornercollar",
    bottomInnerDiameter: 35,
    topInnerDiameter: 33,
    height: 30,
    wallThickness: 2,
    arms: 2,
    armLength: 60,
    wireDiameter: 5,
    armAngle: 90,
    armZ: 15,
  })
  expect(getWireCornerCollarDimensions().bottomOuterDiameter).toBeCloseTo(39, 6)
})

test("wirecornercollar supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "wirecornercollar_bottomid27mm_topid25.4mm_h34mm_armz17mm_arml75mm",
  )
  expect(parsed.fn).toBe("wirecornercollar")
  if (parsed.fn !== "wirecornercollar") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(wireCornerCollarModelPropsSchema.parse({})).toBeDefined()
})

test("wirecornercollar rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("wirecornercollar_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("wirecornercollar_bottomid33mm_topid35mm"),
  ).toThrow()
})

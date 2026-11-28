import { expect, test } from "bun:test"
import {
  ductDamperModelPropsSchema,
  getDuctDamperDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("ductdamper resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ductdamper_od150mm_l100mm_wall0.8mm_bladed147mm_bladet1mm_shaft6mm_shaftz50mm_handlel50mm_handlew15mm_openangle0deg",
  )
  expect(parsed).toEqual({
    fn: "ductdamper",
    outerDiameter: 150,
    length: 100,
    wallThickness: 0.8,
    bladeDiameter: 147,
    bladeThickness: 1,
    shaftDiameter: 6,
    shaftZ: 50,
    handleLength: 50,
    handleWidth: 15,
    openAngle: 0,
  })
  expect(getDuctDamperDimensions().innerBoreDiameter).toBeCloseTo(148.4, 6)
})

test("ductdamper supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ductdamper_od200mm_bladed196mm_l140mm_shaftz70mm_openangle45deg",
  )
  expect(parsed.fn).toBe("ductdamper")
  if (parsed.fn !== "ductdamper") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(ductDamperModelPropsSchema.parse({})).toBeDefined()
})

test("ductdamper rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("ductdamper_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("ductdamper_od150mm_wall1mm_bladed149mm"),
  ).toThrow()
})

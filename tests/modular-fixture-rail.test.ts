import { expect, test } from "bun:test"
import {
  getModularFixtureRailDimensions,
  modelDefinitionSchema,
  modularFixtureRailModelPropsSchema,
  parseModelString,
} from "../src"

test("modularfixturerail resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "modularfixturerail_l200mm_w30mm_h20mm_toothpitch10mm_toothdepth3mm_toothangle60deg_holes4_hole6.6mm_pitch50mm_end25mm",
  )
  expect(parsed).toEqual({
    fn: "modularfixturerail",
    length: 200,
    width: 30,
    height: 20,
    toothPitch: 10,
    toothDepth: 3,
    toothAngle: 60,
    holes: 4,
    holeDiameter: 6.6,
    holePitch: 50,
    endMargin: 25,
  })
  expect(getModularFixtureRailDimensions().rootWebHeight).toBeCloseTo(17, 6)
})

test("modularfixturerail supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "modularfixturerail_l250mm_w36mm_h25mm_holes5_end25mm",
  )
  expect(parsed.fn).toBe("modularfixturerail")
  if (parsed.fn !== "modularfixturerail") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(modularFixtureRailModelPropsSchema.parse({})).toBeDefined()
})

test("modularfixturerail rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("modularfixturerail_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("modularfixturerail_h20mm_toothdepth16mm"),
  ).toThrow()
})

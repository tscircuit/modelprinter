import { expect, test } from "bun:test"
import {
  bevelGearModelPropsSchema,
  getBevelGearDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("bevelgear resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "bevelgear_teeth20_module2mm_bore8mm_angle45deg_facew10mm_pa20deg_hand(straight)_mount(keyway)_keyw3mm",
  )
  expect(parsed).toEqual({
    fn: "bevelgear",
    teeth: 20,
    module: 2,
    boreDiameter: 8,
    coneAngle: 45,
    faceWidth: 10,
    pressureAngle: 20,
    toothHand: "straight",
    mountStyle: "keyway",
    keywayWidth: 3,
  })
  expect(getBevelGearDimensions().pitchDiameter).toBeCloseTo(40, 6)
})

test("bevelgear supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "bevelgear_teeth24_module2.5mm_bore12mm_angle45deg_facew12mm_pa20deg_hand(straight)_mount(keyway)_keyw4mm",
  )
  expect(parsed.fn).toBe("bevelgear")
  if (parsed.fn !== "bevelgear") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(bevelGearModelPropsSchema.parse({})).toBeDefined()
})

test("bevelgear rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("bevelgear_unknownselector(bad)")).toThrow()
  expect(() =>
    parseModelString("bevelgear_teeth10_module1mm_bore12mm"),
  ).toThrow()
})

import { expect, test } from "bun:test"
import {
  gearboxTorqueArmModelPropsSchema,
  getGearboxTorqueArmDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("gearboxtorquearm resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "gearboxtorquearm_bore60mm_hubod90mm_hubl40mm_keyw18mm_keyd6mm_arml250mm_armw50mm_armt12mm_eye20mm_eyecenter250mm",
  )
  expect(parsed).toEqual({
    fn: "gearboxtorquearm",
    boreDiameter: 60,
    hubOuterDiameter: 90,
    hubLength: 40,
    keywayWidth: 18,
    keywayDepth: 6,
    armOverallLength: 250,
    armWidth: 50,
    armThickness: 12,
    anchorEyeDiameter: 20,
    eyeCenterDistance: 250,
  })
  expect(getGearboxTorqueArmDimensions().minimumKeywayRootWall).toBeCloseTo(
    9,
    6,
  )
})

test("gearboxtorquearm supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "gearboxtorquearm_bore75mm_hubod112mm_hubl50mm_keyw20mm_keyd7.5mm_arml300mm_armw60mm_armt15mm_eye24mm_eyecenter300mm",
  )
  expect(parsed.fn).toBe("gearboxtorquearm")
  if (parsed.fn !== "gearboxtorquearm") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(gearboxTorqueArmModelPropsSchema.parse({})).toBeDefined()
})

test("gearboxtorquearm rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("gearboxtorquearm_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("gearboxtorquearm_bore60mm_hubod64mm_keyd6mm"),
  ).toThrow()
})

import { expect, test } from "bun:test"
import {
  faceplateArborModelPropsSchema,
  getFaceplateArborDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("faceplatearbor resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "faceplatearbor_shank12mm_shankl72mm_plate60mm_platet8mm_holes4_hole6.6mm_pcd40mm_clock45deg",
  )
  expect(parsed).toEqual({
    fn: "faceplatearbor",
    shankDiameter: 12,
    shankLength: 72,
    plateDiameter: 60,
    plateThickness: 8,
    holes: 4,
    holeDiameter: 6.6,
    boltCircleDiameter: 40,
    clockAngle: 45,
  })
  expect(getFaceplateArborDimensions().overallLength).toBeCloseTo(80, 6)
})

test("faceplatearbor supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "faceplatearbor_shank16mm_plate80mm_platet10mm_pcd55mm_clock0deg",
  )
  expect(parsed.fn).toBe("faceplatearbor")
  if (parsed.fn !== "faceplatearbor") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(faceplateArborModelPropsSchema.parse({})).toBeDefined()
})

test("faceplatearbor rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("faceplatearbor_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("faceplatearbor_plate60mm_pcd58mm_hole6.6mm"),
  ).toThrow()
})

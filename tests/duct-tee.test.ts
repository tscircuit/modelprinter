import { expect, test } from "bun:test"
import {
  ductTeeModelPropsSchema,
  getDuctTeeDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("ducttee resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ducttee_mainod150mm_branchod100mm_mainl300mm_branchl100mm_branchpos150mm_wall0.8mm_angle90deg_crimpl25mm",
  )
  expect(parsed).toEqual({
    fn: "ducttee",
    mainOuterDiameter: 150,
    branchOuterDiameter: 100,
    mainLength: 300,
    branchLength: 100,
    branchPosition: 150,
    wallThickness: 0.8,
    branchAngle: 90,
    crimpLength: 25,
  })
  expect(getDuctTeeDimensions().branchTipRadiusFromAxis).toBeCloseTo(175, 6)
})

test("ducttee supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ducttee_mainod200mm_branchod125mm_mainl400mm_branchpos200mm",
  )
  expect(parsed.fn).toBe("ducttee")
  if (parsed.fn !== "ducttee") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(ductTeeModelPropsSchema.parse({})).toBeDefined()
})

test("ducttee rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("ducttee_spec(legacy)")).toThrow()
  expect(() => parseModelString("ducttee_mainod125mm_branchod150mm")).toThrow()
})

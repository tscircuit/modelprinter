import { expect, test } from "bun:test"
import {
  ductWyeModelPropsSchema,
  getDuctWyeDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("ductwye resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ductwye_mainod150mm_branchod100mm_mainl300mm_branchl150mm_branchpos150mm_wall0.8mm_angle45deg_crimpl25mm",
  )
  expect(parsed).toEqual({
    fn: "ductwye",
    mainOuterDiameter: 150,
    branchOuterDiameter: 100,
    mainLength: 300,
    branchLength: 150,
    branchPosition: 150,
    wallThickness: 0.8,
    branchAngle: 45,
    crimpLength: 25,
  })
  expect(getDuctWyeDimensions().mainInnerDiameter).toBeCloseTo(148.4, 6)
})

test("ductwye supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ductwye_mainod200mm_branchod150mm_mainl420mm_branchpos210mm",
  )
  expect(parsed.fn).toBe("ductwye")
  if (parsed.fn !== "ductwye") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(ductWyeModelPropsSchema.parse({})).toBeDefined()
})

test("ductwye rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("ductwye_spec(legacy)")).toThrow()
  expect(() => parseModelString("ductwye_mainod120mm_branchod150mm")).toThrow()
})

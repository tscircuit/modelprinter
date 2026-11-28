import { expect, test } from "bun:test"
import {
  getNeedleValveDimensions,
  modelDefinitionSchema,
  needleValveModelPropsSchema,
  parseModelString,
} from "../src"

test("needlevalve resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "needlevalve_npt0.25in_l45mm_knobod25mm_ends(female,female)_construction(straightbonnet)_bodyw20mm_bodyh20mm_bonnetl30mm_threadstandard(asmeb1.20.1)_stemaxis(vertical)",
  )
  expect(parsed).toEqual({
    fn: "needlevalve",
    nominalPipeSize: 6.35,
    endToEndLength: 45,
    knobOuterDiameter: 25,
    ends: ["female", "female"],
    bonnetStyle: "straightbonnet",
    bodyWidth: 20,
    bodyHeight: 20,
    bonnetProjectionLength: 30,
    threadStandard: "asmeb1.20.1",
    stemAxisOrientation: "vertical",
  })
  expect(getNeedleValveDimensions().totalHeightAboveCenterline).toBeCloseTo(
    40,
    6,
  )
})

test("needlevalve supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "needlevalve_npt0.375in_l55mm_knobod32mm_ends(female,female)_construction(straightbonnet)_bodyw25mm_bodyh25mm_bonnetl36mm_threadstandard(asmeb1.20.1)_stemaxis(vertical)",
  )
  expect(parsed.fn).toBe("needlevalve")
  if (parsed.fn !== "needlevalve") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(needleValveModelPropsSchema.parse({})).toBeDefined()
})

test("needlevalve rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("needlevalve_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("needlevalve_npt0.75in_bodyw16mm")).toThrow()
})

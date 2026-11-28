import { expect, test } from "bun:test"
import {
  getInlineCheckValveDimensions,
  inlineCheckValveModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("inlinecheckvalve resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "inlinecheckvalve_npt0.25in_l45mm_ends(female,female)_construction(axialspringpoppet)_bodyod20mm_bore8mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "inlinecheckvalve",
    nominalPipeSize: 6.35,
    overallLength: 45,
    ends: ["female", "female"],
    internalMechanism: "axialspringpoppet",
    bodyOuterDiameter: 20,
    seatBoreDiameter: 8,
    threadStandard: "asmeb1.20.1",
  })
  expect(getInlineCheckValveDimensions().housingWallThickness).toBeCloseTo(6, 6)
})

test("inlinecheckvalve supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "inlinecheckvalve_npt0.5in_l58mm_ends(female,female)_construction(axialspringpoppet)_bodyod28mm_bore12mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("inlinecheckvalve")
  if (parsed.fn !== "inlinecheckvalve") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(inlineCheckValveModelPropsSchema.parse({})).toBeDefined()
})

test("inlinecheckvalve rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("inlinecheckvalve_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("inlinecheckvalve_bodyod16mm_bore16mm"),
  ).toThrow()
})

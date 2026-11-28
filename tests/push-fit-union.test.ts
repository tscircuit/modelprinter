import { expect, test } from "bun:test"
import {
  getPushFitUnionDimensions,
  modelDefinitionSchema,
  parseModelString,
  pushFitUnionModelPropsSchema,
} from "../src"

test("pushfitunion resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pushfitunion_tubeod6mm_l30mm_ends(collet,collet)_collet(sleeved)_releaseod10mm_bodyod12mm_bore4mm",
  )
  expect(parsed).toEqual({
    fn: "pushfitunion",
    tubeOuterDiameter: 6,
    overallLength: 30,
    ends: ["collet", "collet"],
    colletStyle: "sleeved",
    releaseRingOuterDiameter: 10,
    bodyOuterDiameter: 12,
    throughBoreDiameter: 4,
  })
  expect(getPushFitUnionDimensions().housingRadialWall).toBeCloseTo(3, 6)
})

test("pushfitunion supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pushfitunion_tubeod8mm_l36mm_ends(collet,collet)_collet(sleeved)_releaseod12.5mm_bodyod15mm_bore5.5mm",
  )
  expect(parsed.fn).toBe("pushfitunion")
  if (parsed.fn !== "pushfitunion") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pushFitUnionModelPropsSchema.parse({})).toBeDefined()
})

test("pushfitunion rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("pushfitunion_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("pushfitunion_tubeod6mm_bodyod5.5mm")).toThrow()
})

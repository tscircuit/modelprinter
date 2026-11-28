import { expect, test } from "bun:test"
import {
  getPushFitTeeDimensions,
  modelDefinitionSchema,
  parseModelString,
  pushFitTeeModelPropsSchema,
} from "../src"

test("pushfittee resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pushfittee_tubeod6mm_span35mm_ends(collet,collet,collet)_branchangle90deg_collet(sleeved)_releaseod10mm_bodyod12mm",
  )
  expect(parsed).toEqual({
    fn: "pushfittee",
    tubeOuterDiameter: 6,
    runSpan: 35,
    ends: ["collet", "collet", "collet"],
    branchAngle: 90,
    colletStyle: "sleeved",
    releaseRingOuterDiameter: 10,
    bodyOuterDiameter: 12,
  })
  expect(getPushFitTeeDimensions().housingRadialMargin).toBeCloseTo(1, 6)
})

test("pushfittee supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pushfittee_tubeod8mm_span44mm_ends(collet,collet,collet)_branchangle90deg_collet(sleeved)_releaseod12.5mm_bodyod15mm",
  )
  expect(parsed.fn).toBe("pushfittee")
  if (parsed.fn !== "pushfittee") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pushFitTeeModelPropsSchema.parse({})).toBeDefined()
})

test("pushfittee rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("pushfittee_unknownselector(bad)")).toThrow()
  expect(() =>
    parseModelString("pushfittee_releaseod12mm_bodyod11mm"),
  ).toThrow()
})

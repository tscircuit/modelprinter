import { expect, test } from "bun:test"
import {
  getPushFitBulkheadDimensions,
  modelDefinitionSchema,
  parseModelString,
  pushFitBulkheadModelPropsSchema,
} from "../src"

test("pushfitbulkhead resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pushfitbulkhead_tubeod6mm_panelt3mm_l35mm_ends(collet,collet)_collet(sleeved)_releaseod10mm_panelm12_panelthreadpitch1mm_nutaf17mm_bore4mm",
  )
  expect(parsed).toEqual({
    fn: "pushfitbulkhead",
    tubeOuterDiameter: 6,
    panelThickness: 3,
    overallLength: 35,
    ends: ["collet", "collet"],
    colletStyle: "sleeved",
    releaseRingOuterDiameter: 10,
    panelThreadDiameter: 12,
    panelThreadPitch: 1,
    locknutAcrossFlats: 17,
    throughBoreDiameter: 4,
  })
  expect(getPushFitBulkheadDimensions().panelLocknutFlangeAnnulus).toBeCloseTo(
    2.5,
    6,
  )
})

test("pushfitbulkhead supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pushfitbulkhead_tubeod8mm_panelt4mm_l42mm_ends(collet,collet)_collet(sleeved)_releaseod12.5mm_panelm16_panelthreadpitch1mm_nutaf22mm_bore5.5mm",
  )
  expect(parsed.fn).toBe("pushfitbulkhead")
  if (parsed.fn !== "pushfitbulkhead") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pushFitBulkheadModelPropsSchema.parse({})).toBeDefined()
})

test("pushfitbulkhead rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("pushfitbulkhead_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("pushfitbulkhead_releaseod14mm_panelm12"),
  ).toThrow()
})

import { expect, test } from "bun:test"
import {
  compressionMaleModelPropsSchema,
  getCompressionMaleDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("compressionmale resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "compressionmale_tubeod6mm_npt0.25in_l30mm_ends(twinferrule,male)_seatangle20deg_nutm12_nutthreadpitch1.5mm_nutaf14mm_hexaf14mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "compressionmale",
    tubeOuterDiameter: 6,
    nominalPipeSize: 6.35,
    overallLength: 30,
    ends: ["twinferrule", "male"],
    ferruleSeatConeAngle: 20,
    nutThreadDiameter: 12,
    nutThreadPitch: 1.5,
    nutAcrossFlats: 14,
    bodyHexAcrossFlats: 14,
    threadStandard: "asmeb1.20.1",
  })
  expect(getCompressionMaleDimensions().nutWallAtFlats).toBeCloseTo(1, 6)
})

test("compressionmale supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "compressionmale_tubeod8mm_npt0.375in_l36mm_ends(twinferrule,male)_seatangle20deg_nutm14_nutthreadpitch1.5mm_nutaf17mm_hexaf17mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("compressionmale")
  if (parsed.fn !== "compressionmale") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(compressionMaleModelPropsSchema.parse({})).toBeDefined()
})

test("compressionmale rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("compressionmale_unknownselector(bad)"),
  ).toThrow()
  expect(() => parseModelString("compressionmale_tubeod10mm_nutm9")).toThrow()
})

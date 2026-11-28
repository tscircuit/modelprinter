import { expect, test } from "bun:test"
import {
  compressionUnionModelPropsSchema,
  getCompressionUnionDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("compressionunion resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "compressionunion_tubeod6mm_l35mm_ends(twinferrule,twinferrule)_seatangle20deg_nutm12_nutthreadpitch1.5mm_nutaf14mm_bore4mm",
  )
  expect(parsed).toEqual({
    fn: "compressionunion",
    tubeOuterDiameter: 6,
    overallLength: 35,
    ends: ["twinferrule", "twinferrule"],
    ferruleSeatConeAngle: 20,
    nutThreadDiameter: 12,
    nutThreadPitch: 1.5,
    nutAcrossFlats: 14,
    throughBoreDiameter: 4,
  })
  expect(getCompressionUnionDimensions().tubeStopShoulderWidth).toBeCloseTo(
    1,
    6,
  )
})

test("compressionunion supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "compressionunion_tubeod8mm_l42mm_ends(twinferrule,twinferrule)_seatangle20deg_nutm14_nutthreadpitch1.5mm_nutaf17mm_bore6mm",
  )
  expect(parsed.fn).toBe("compressionunion")
  if (parsed.fn !== "compressionunion") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(compressionUnionModelPropsSchema.parse({})).toBeDefined()
})

test("compressionunion rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("compressionunion_unknownselector(bad)"),
  ).toThrow()
  expect(() => parseModelString("compressionunion_tubeod8mm_nutm7")).toThrow()
})

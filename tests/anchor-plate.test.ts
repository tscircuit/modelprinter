import { expect, test } from "bun:test"
import {
  anchorPlateModelPropsSchema,
  getAnchorPlateDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("anchorplate resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "anchorplate_w80mm_l80mm_h5mm_studs4_studd10mm_studl75mm_studp50mm_headod18mm_headh5mm_squarelayout",
  )
  expect(parsed).toEqual({
    fn: "anchorplate",
    plateWidth: 80,
    plateLength: 80,
    plateThickness: 5,
    studs: 4,
    studDiameter: 10,
    studLength: 75,
    studPitch: 50,
    studHeadDiameter: 18,
    studHeadHeight: 5,
    squareLayout: true,
  })
  expect(getAnchorPlateDimensions().totalEmbedmentDepth).toBeCloseTo(80, 6)
})

test("anchorplate supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "anchorplate_w120mm_l120mm_h8mm_studs4_studd12mm_studl100mm_studp80mm_headod22mm_headh6mm",
  )
  expect(parsed.fn).toBe("anchorplate")
  if (parsed.fn !== "anchorplate") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(anchorPlateModelPropsSchema.parse({})).toBeDefined()
})

test("anchorplate rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("anchorplate_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("anchorplate_w80mm_studp70mm_headod18mm"),
  ).toThrow()
})

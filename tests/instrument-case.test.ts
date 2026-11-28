import { expect, test } from "bun:test"
import {
  getInstrumentCaseDimensions,
  instrumentCaseModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("instrumentcase resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "instrumentcase_w180mm_d130mm_h75mm_wall2mm_corner5mm_bezel6mm_pcblips2mm_lid(rearscrew)_screws4_hp(160mm,55mm)",
  )
  expect(parsed).toEqual({
    fn: "instrumentcase",
    width: 180,
    depth: 130,
    height: 75,
    wallThickness: 2,
    outerCornerRadius: 5,
    frontBezelDepth: 6,
    pcbGuideLipProjection: 2,
    lidClosureStyle: "rearscrew",
    screws: 4,
    rearScrewPitch: [160, 55],
  })
  expect(getInstrumentCaseDimensions().internalCardClearWidth).toBeCloseTo(
    172,
    6,
  )
})

test("instrumentcase supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "instrumentcase_w220mm_d160mm_h90mm_wall2.5mm_corner6mm_bezel8mm_pcblips2.5mm_lid(rearscrew)_screws4_hp(196mm,68mm)",
  )
  expect(parsed.fn).toBe("instrumentcase")
  if (parsed.fn !== "instrumentcase") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(instrumentCaseModelPropsSchema.parse({})).toBeDefined()
})

test("instrumentcase rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("instrumentcase_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("instrumentcase_w180mm_h75mm_hp(190mm,80mm)"),
  ).toThrow()
})

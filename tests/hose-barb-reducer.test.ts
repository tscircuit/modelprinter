import { expect, test } from "bun:test"
import {
  getHoseBarbReducerDimensions,
  hoseBarbReducerModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("hosebarbreducer resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "hosebarbreducer_hoseid10mm_otherhoseid6mm_l40mm_ends(barb,barb)_barbs3_barbp3mm_barbod11mm_otherbarbod7mm_bore4mm",
  )
  expect(parsed).toEqual({
    fn: "hosebarbreducer",
    primaryHoseInnerDiameter: 10,
    reducedHoseInnerDiameter: 6,
    overallLength: 40,
    ends: ["barb", "barb"],
    barbs: 3,
    barbPitch: 3,
    primaryBarbOuterDiameter: 11,
    reducedBarbOuterDiameter: 7,
    throughBoreDiameter: 4,
  })
  expect(getHoseBarbReducerDimensions().hoseBoreReductionStep).toBeCloseTo(2, 6)
})

test("hosebarbreducer supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "hosebarbreducer_hoseid12mm_otherhoseid8mm_l48mm_ends(barb,barb)_barbs4_barbp3.2mm_barbod13.2mm_otherbarbod9.2mm_bore5.5mm",
  )
  expect(parsed.fn).toBe("hosebarbreducer")
  if (parsed.fn !== "hosebarbreducer") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(hoseBarbReducerModelPropsSchema.parse({})).toBeDefined()
})

test("hosebarbreducer rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("hosebarbreducer_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("hosebarbreducer_hoseid6mm_otherhoseid10mm"),
  ).toThrow()
})

import { expect, test } from "bun:test"
import {
  getHoseBarbTeeDimensions,
  hoseBarbTeeModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("hosebarbtee resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "hosebarbtee_hoseid6mm_span40mm_ends(barb,barb,barb)_branchangle90deg_barbs3_barbp3mm_barbod7mm_bore4mm",
  )
  expect(parsed).toEqual({
    fn: "hosebarbtee",
    hoseInnerDiameter: 6,
    runEndToEndSpan: 40,
    ends: ["barb", "barb", "barb"],
    branchAngle: 90,
    barbs: 3,
    barbPitch: 3,
    barbOuterDiameter: 7,
    throughBoreDiameter: 4,
  })
  expect(getHoseBarbTeeDimensions().halfRunLegLength).toBeCloseTo(20, 6)
})

test("hosebarbtee supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "hosebarbtee_hoseid8mm_span52mm_ends(barb,barb,barb)_branchangle90deg_barbs4_barbp3.2mm_barbod9.2mm_bore5.5mm",
  )
  expect(parsed.fn).toBe("hosebarbtee")
  if (parsed.fn !== "hosebarbtee") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(hoseBarbTeeModelPropsSchema.parse({})).toBeDefined()
})

test("hosebarbtee rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("hosebarbtee_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("hosebarbtee_hoseid6mm_bore6.5mm")).toThrow()
})

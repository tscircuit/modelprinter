import { expect, test } from "bun:test"
import {
  getHoseBarbAdapterDimensions,
  hoseBarbAdapterModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("hosebarbadapter resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "hosebarbadapter_hoseid6mm_npt0.25in_l30mm_ends(barb,male)_barbs3_barbp3mm_barbod7mm_hexaf14mm_bore4mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "hosebarbadapter",
    hoseInnerDiameter: 6,
    nominalPipeSize: 6.35,
    overallLength: 30,
    ends: ["barb", "male"],
    barbs: 3,
    barbPitch: 3,
    barbOuterDiameter: 7,
    hexAcrossFlats: 14,
    throughBoreDiameter: 4,
    threadStandard: "asmeb1.20.1",
  })
  expect(getHoseBarbAdapterDimensions().barbCoreWall).toBeCloseTo(1, 6)
})

test("hosebarbadapter supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "hosebarbadapter_hoseid8mm_npt0.375in_l38mm_ends(barb,male)_barbs4_barbp3.2mm_barbod9.2mm_hexaf17mm_bore5.5mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("hosebarbadapter")
  if (parsed.fn !== "hosebarbadapter") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(hoseBarbAdapterModelPropsSchema.parse({})).toBeDefined()
})

test("hosebarbadapter rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("hosebarbadapter_unknownselector(bad)"),
  ).toThrow()
  expect(() => parseModelString("hosebarbadapter_hoseid6mm_bore7mm")).toThrow()
})

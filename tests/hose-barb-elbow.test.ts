import { expect, test } from "bun:test"
import {
  getHoseBarbElbowDimensions,
  hoseBarbElbowModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("hosebarbelbow resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "hosebarbelbow_hoseid6mm_npt0.25in_r15mm_ends(barb,male)_angle90deg_barbs3_barbp3mm_barbod7mm_hexaf14mm_bore4mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "hosebarbelbow",
    hoseInnerDiameter: 6,
    nominalPipeSize: 6.35,
    bendCenterRadius: 15,
    ends: ["barb", "male"],
    bendAngle: 90,
    barbs: 3,
    barbPitch: 3,
    barbOuterDiameter: 7,
    hexAcrossFlats: 14,
    throughBoreDiameter: 4,
    threadStandard: "asmeb1.20.1",
  })
  expect(getHoseBarbElbowDimensions().innerBendClearanceRadius).toBeCloseTo(
    13,
    6,
  )
})

test("hosebarbelbow supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "hosebarbelbow_hoseid8mm_npt0.375in_r18mm_ends(barb,male)_angle90deg_barbs4_barbp3.2mm_barbod9.2mm_hexaf17mm_bore5.5mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("hosebarbelbow")
  if (parsed.fn !== "hosebarbelbow") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(hoseBarbElbowModelPropsSchema.parse({})).toBeDefined()
})

test("hosebarbelbow rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("hosebarbelbow_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("hosebarbelbow_hoseid6mm_bore6.5mm")).toThrow()
})

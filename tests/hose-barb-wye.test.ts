import { expect, test } from "bun:test"
import {
  getHoseBarbWyeDimensions,
  hoseBarbWyeModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("hosebarbwye resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "hosebarbwye_hoseid6mm_angle60deg_span40mm_ends(barb,barb,barb)_topology(symmetryy)_barbs3_barbp3mm_barbod7mm_bore4mm",
  )
  expect(parsed).toEqual({
    fn: "hosebarbwye",
    hoseInnerDiameter: 6,
    includedBranchAngle: 60,
    overallAxialSpan: 40,
    ends: ["barb", "barb", "barb"],
    wyeTopology: "symmetryy",
    barbs: 3,
    barbPitch: 3,
    barbOuterDiameter: 7,
    throughBoreDiameter: 4,
  })
  expect(getHoseBarbWyeDimensions().barbCoreWall).toBeCloseTo(1, 6)
})

test("hosebarbwye supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "hosebarbwye_hoseid8mm_angle60deg_span50mm_ends(barb,barb,barb)_topology(symmetryy)_barbs4_barbp3.2mm_barbod9.2mm_bore5.5mm",
  )
  expect(parsed.fn).toBe("hosebarbwye")
  if (parsed.fn !== "hosebarbwye") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(hoseBarbWyeModelPropsSchema.parse({})).toBeDefined()
})

test("hosebarbwye rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("hosebarbwye_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("hosebarbwye_hoseid6mm_bore6.5mm")).toThrow()
})

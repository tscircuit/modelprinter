import { expect, test } from "bun:test"
import {
  getHoseBarbUnionDimensions,
  hoseBarbUnionModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("hosebarbunion resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "hosebarbunion_hoseid6mm_l40mm_ends(barb,barb)_barbs3_barbp3mm_barbod7mm_bore4mm_centerod8mm",
  )
  expect(parsed).toEqual({
    fn: "hosebarbunion",
    hoseInnerDiameter: 6,
    overallLength: 40,
    ends: ["barb", "barb"],
    barbs: 3,
    barbPitch: 3,
    barbOuterDiameter: 7,
    throughBoreDiameter: 4,
    centerCollarOuterDiameter: 8,
  })
  expect(getHoseBarbUnionDimensions().centerStopShoulder).toBeCloseTo(0.5, 6)
})

test("hosebarbunion supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "hosebarbunion_hoseid8mm_l50mm_ends(barb,barb)_barbs4_barbp3.2mm_barbod9.2mm_bore5.5mm_centerod11mm",
  )
  expect(parsed.fn).toBe("hosebarbunion")
  if (parsed.fn !== "hosebarbunion") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(hoseBarbUnionModelPropsSchema.parse({})).toBeDefined()
})

test("hosebarbunion rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("hosebarbunion_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("hosebarbunion_hoseid6mm_bore6.5mm")).toThrow()
})

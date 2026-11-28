import { expect, test } from "bun:test"
import {
  getHoseBarbDoubleElbowDimensions,
  hoseBarbDoubleElbowModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("hosebarbdoubleelbow resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "hosebarbdoubleelbow_hoseid6mm_r15mm_ends(barb,barb)_angle90deg_barbs3_barbp3mm_barbod7mm_bore4mm",
  )
  expect(parsed).toEqual({
    fn: "hosebarbdoubleelbow",
    hoseInnerDiameter: 6,
    bendCenterRadius: 15,
    ends: ["barb", "barb"],
    bendAngle: 90,
    barbs: 3,
    barbPitch: 3,
    barbOuterDiameter: 7,
    throughBoreDiameter: 4,
  })
  expect(getHoseBarbDoubleElbowDimensions().barbCoreWall).toBeCloseTo(1, 6)
})

test("hosebarbdoubleelbow supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "hosebarbdoubleelbow_hoseid8mm_r18mm_ends(barb,barb)_angle90deg_barbs4_barbp3.2mm_barbod9.2mm_bore5.5mm",
  )
  expect(parsed.fn).toBe("hosebarbdoubleelbow")
  if (parsed.fn !== "hosebarbdoubleelbow") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(hoseBarbDoubleElbowModelPropsSchema.parse({})).toBeDefined()
})

test("hosebarbdoubleelbow rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("hosebarbdoubleelbow_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("hosebarbdoubleelbow_hoseid6mm_bore6.5mm"),
  ).toThrow()
})

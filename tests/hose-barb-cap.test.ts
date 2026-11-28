import { expect, test } from "bun:test"
import {
  getHoseBarbCapDimensions,
  hoseBarbCapModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("hosebarbcap resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "hosebarbcap_hoseid6mm_l20mm_end(barb)_barbs3_barbp3mm_barbod7mm_headod9mm_profile(solid)",
  )
  expect(parsed).toEqual({
    fn: "hosebarbcap",
    hoseInnerDiameter: 6,
    overallLength: 20,
    endStyle: "barb",
    barbs: 3,
    barbPitch: 3,
    barbOuterDiameter: 7,
    headOuterDiameter: 9,
    coreProfile: "solid",
  })
  expect(getHoseBarbCapDimensions().barbedInsertSpan).toBeCloseTo(9, 6)
})

test("hosebarbcap supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "hosebarbcap_hoseid8mm_l26mm_end(barb)_barbs4_barbp3.5mm_barbod9.2mm_headod12mm_profile(solid)",
  )
  expect(parsed.fn).toBe("hosebarbcap")
  if (parsed.fn !== "hosebarbcap") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(hoseBarbCapModelPropsSchema.parse({})).toBeDefined()
})

test("hosebarbcap rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("hosebarbcap_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("hosebarbcap_barbod8mm_headod7.5mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  getSClipDimensions,
  modelDefinitionSchema,
  parseModelString,
  sClipModelPropsSchema,
} from "../src"

test("sclip resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "sclip_wire2mm_l30mm_w12mm_endradius5mm_bridge8mm_tipgap2mm_sform_flatplane",
  )
  expect(parsed).toEqual({
    fn: "sclip",
    wireDiameter: 2,
    overallLength: 30,
    overallWidth: 12,
    endHookRadius: 5,
    bridgeLength: 8,
    tipEntryGap: 2,
    sForm: true,
    flatPlane: true,
  })
  expect(getSClipDimensions().hookOuterSpan).toBeCloseTo(12, 6)
})

test("sclip supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "sclip_wire2.5mm_l38mm_w15mm_endradius6mm_bridge10mm_tipgap2.5mm",
  )
  expect(parsed.fn).toBe("sclip")
  if (parsed.fn !== "sclip") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(sClipModelPropsSchema.parse({})).toBeDefined()
})

test("sclip rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("sclip_spec(legacy)")).toThrow()
  expect(() => parseModelString("sclip_w12mm_endradius7mm")).toThrow()
})

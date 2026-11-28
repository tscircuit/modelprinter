import { expect, test } from "bun:test"
import {
  getSafetyClipDimensions,
  modelDefinitionSchema,
  parseModelString,
  safetyClipModelPropsSchema,
} from "../src"

test("safetyclip resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "safetyclip_w10mm_l25mm_strip0.8mm_gap3mm_slotw4mm_slotl15mm_uform_hookedends",
  )
  expect(parsed).toEqual({
    fn: "safetyclip",
    width: 10,
    length: 25,
    stripThickness: 0.8,
    jawGap: 3,
    slotWidth: 4,
    slotLength: 15,
    uForm: true,
    hookedEnds: true,
  })
  expect(getSafetyClipDimensions().outerFoldHeight).toBeCloseTo(4.6, 6)
})

test("safetyclip supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "safetyclip_w14mm_l32mm_strip1mm_gap4mm_slotw5mm_slotl20mm",
  )
  expect(parsed.fn).toBe("safetyclip")
  if (parsed.fn !== "safetyclip") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(safetyClipModelPropsSchema.parse({})).toBeDefined()
})

test("safetyclip rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("safetyclip_spec(legacy)")).toThrow()
  expect(() => parseModelString("safetyclip_w10mm_slotw9.5mm")).toThrow()
})

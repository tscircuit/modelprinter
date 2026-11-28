import { expect, test } from "bun:test"
import {
  getMixingNozzleHolderDimensions,
  mixingNozzleHolderModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("mixingnozzleholder resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "mixingnozzleholder_seatentry12mm_seatexit8mm_seatl20mm_l50mm_splitw2mm_basew40mm_basel60mm_baset8mm_mountslots2_slotw6mm_slotl20mm_pitch30mm",
  )
  expect(parsed).toEqual({
    fn: "mixingnozzleholder",
    seatEntryDiameter: 12,
    seatExitDiameter: 8,
    seatLength: 20,
    overallLength: 50,
    splitSlotWidth: 2,
    baseWidth: 40,
    baseLength: 60,
    baseThickness: 8,
    mountSlots: 2,
    slotWidth: 6,
    slotLength: 20,
    slotPitch: 30,
  })
  expect(getMixingNozzleHolderDimensions().taperDiameterReduction).toBeCloseTo(
    4,
    6,
  )
})

test("mixingnozzleholder supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "mixingnozzleholder_seatentry15mm_seatexit10mm_l60mm_basel75mm",
  )
  expect(parsed.fn).toBe("mixingnozzleholder")
  if (parsed.fn !== "mixingnozzleholder") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(mixingNozzleHolderModelPropsSchema.parse({})).toBeDefined()
})

test("mixingnozzleholder rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("mixingnozzleholder_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("mixingnozzleholder_seatentry8mm_seatexit12mm"),
  ).toThrow()
})

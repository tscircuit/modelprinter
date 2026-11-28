import { expect, test } from "bun:test"
import {
  getSlatwallPanelDimensions,
  modelDefinitionSchema,
  parseModelString,
  slatwallPanelModelPropsSchema,
} from "../src"

test("slatwallpanel resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "slatwallpanel_w600mm_h600mm_t18mm_pitch75mm_slots8_slotmouth8mm_slotcavity15mm_slotdepth10mm_firstslot37.5mm",
  )
  expect(parsed).toEqual({
    fn: "slatwallpanel",
    width: 600,
    height: 600,
    thickness: 18,
    slotPitch: 75,
    slots: 8,
    slotMouthHeight: 8,
    slotCavityHeight: 15,
    slotDepth: 10,
    firstSlotOffset: 37.5,
  })
  expect(getSlatwallPanelDimensions().backWallLigament).toBeCloseTo(8, 6)
})

test("slatwallpanel supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "slatwallpanel_w900mm_h600mm_t22mm_slotdepth12mm",
  )
  expect(parsed.fn).toBe("slatwallpanel")
  if (parsed.fn !== "slatwallpanel") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(slatwallPanelModelPropsSchema.parse({})).toBeDefined()
})

test("slatwallpanel rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("slatwallpanel_spec(legacy)")).toThrow()
  expect(() => parseModelString("slatwallpanel_t18mm_slotdepth17mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  crossSlideViseModelPropsSchema,
  getCrossSlideViseDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("crossslidevise resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "crossslidevise_jaww75mm_jawh25mm_open80mm_l220mm_w180mm_h120mm_travelx100mm_travely100mm_mountslots4_slotw8mm_slotl25mm_pitchx180mm_pitchy140mm",
  )
  expect(parsed).toEqual({
    fn: "crossslidevise",
    jawWidth: 75,
    jawHeight: 25,
    maxOpening: 80,
    length: 220,
    width: 180,
    height: 120,
    travelX: 100,
    travelY: 100,
    mountSlots: 4,
    slotWidth: 8,
    slotLength: 25,
    pitchX: 180,
    pitchY: 140,
  })
  expect(getCrossSlideViseDimensions().slideStackHeight).toBeCloseTo(95, 6)
})

test("crossslidevise supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "crossslidevise_jaww100mm_l260mm_w210mm_pitchx210mm_pitchy170mm",
  )
  expect(parsed.fn).toBe("crossslidevise")
  if (parsed.fn !== "crossslidevise") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(crossSlideViseModelPropsSchema.parse({})).toBeDefined()
})

test("crossslidevise rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("crossslidevise_spec(legacy)")).toThrow()
  expect(() => parseModelString("crossslidevise_jaww200mm_w180mm")).toThrow()
})

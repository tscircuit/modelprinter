import { expect, test } from "bun:test"
import {
  getRotaryTableDimensions,
  modelDefinitionSchema,
  parseModelString,
  rotaryTableModelPropsSchema,
} from "../src"

test("rotarytable resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rotarytable_d150mm_h80mm_tablet20mm_radialslots4_slotw12mm_slotrstart30mm_slotrend65mm_mounts4_hole8.5mm_pitchx180mm_pitchy120mm_basew210mm_basel150mm",
  )
  expect(parsed).toEqual({
    fn: "rotarytable",
    tableDiameter: 150,
    height: 80,
    tableThickness: 20,
    radialSlots: 4,
    slotWidth: 12,
    slotRadiusStart: 30,
    slotRadiusEnd: 65,
    mounts: 4,
    holeDiameter: 8.5,
    pitchX: 180,
    pitchY: 120,
    baseWidth: 210,
    baseLength: 150,
  })
  expect(getRotaryTableDimensions().radialSlotSpan).toBeCloseTo(35, 6)
})

test("rotarytable supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rotarytable_d200mm_slotrend85mm_basew260mm_basel190mm_pitchx225mm_pitchy155mm",
  )
  expect(parsed.fn).toBe("rotarytable")
  if (parsed.fn !== "rotarytable") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rotaryTableModelPropsSchema.parse({})).toBeDefined()
})

test("rotarytable rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rotarytable_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("rotarytable_d150mm_slotrstart70mm_slotrend65mm"),
  ).toThrow()
})

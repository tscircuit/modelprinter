import { expect, test } from "bun:test"
import {
  getMachineViseDimensions,
  machineViseModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("machinevise resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "machinevise_jaww100mm_jawh30mm_open100mm_bodyl250mm_bodyw120mm_h80mm_mountslots4_slotw10mm_slotl25mm_mountpitchx190mm_mountpitchy100mm",
  )
  expect(parsed).toEqual({
    fn: "machinevise",
    jawWidth: 100,
    jawHeight: 30,
    jawOpening: 100,
    bodyLength: 250,
    bodyWidth: 120,
    overallHeight: 80,
    mountSlots: 4,
    slotWidth: 10,
    slotLength: 25,
    mountPitchX: 190,
    mountPitchY: 100,
  })
  expect(getMachineViseDimensions().bedBaseHeight).toBeCloseTo(50, 6)
})

test("machinevise supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "machinevise_jaww125mm_jawh38mm_open125mm_bodyl310mm_bodyw150mm_h95mm_mountslots4_slotw12mm_slotl30mm_mountpitchx240mm_mountpitchy125mm",
  )
  expect(parsed.fn).toBe("machinevise")
  if (parsed.fn !== "machinevise") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(machineViseModelPropsSchema.parse({})).toBeDefined()
})

test("machinevise rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("machinevise_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("machinevise_bodyl200mm_mountpitchx210mm"),
  ).toThrow()
})

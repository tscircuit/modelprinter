import { expect, test } from "bun:test"
import {
  benchViseModelPropsSchema,
  getBenchViseDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("benchvise resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "benchvise_jaww100mm_jawh30mm_open120mm_bodyl250mm_bodyw120mm_bodyh100mm_base160mm_mounts3_mountpcd130mm_mountslotw10mm_mountslotl20mm_screw20mm",
  )
  expect(parsed).toEqual({
    fn: "benchvise",
    jawWidth: 100,
    jawHeight: 30,
    jawOpening: 120,
    bodyLength: 250,
    bodyWidth: 120,
    bodyHeight: 100,
    swivelBaseDiameter: 160,
    mounts: 3,
    mountBoltCircle: 130,
    mountSlotWidth: 10,
    mountSlotLength: 20,
    leadscrewDiameter: 20,
  })
  expect(getBenchViseDimensions().baseRadialMargin).toBeCloseTo(15, 6)
})

test("benchvise supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "benchvise_jaww125mm_jawh36mm_open150mm_bodyl300mm_bodyw140mm_bodyh115mm_base190mm_mounts3_mountpcd155mm_mountslotw12mm_mountslotl24mm_screw24mm",
  )
  expect(parsed.fn).toBe("benchvise")
  if (parsed.fn !== "benchvise") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(benchViseModelPropsSchema.parse({})).toBeDefined()
})

test("benchvise rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("benchvise_spec(legacy)")).toThrow()
  expect(() => parseModelString("benchvise_base120mm_mountpcd130mm")).toThrow()
})

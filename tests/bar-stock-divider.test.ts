import { expect, test } from "bun:test"
import {
  barStockDividerModelPropsSchema,
  getBarStockDividerDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("barstockdivider resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "barstockdivider_l600mm_h300mm_loopw80mm_loops6_pitch100mm_wired8mm_hookdepth20mm_hookthroat3mm_hookw20mm",
  )
  expect(parsed).toEqual({
    fn: "barstockdivider",
    railLength: 600,
    loopHeight: 300,
    loopWidth: 80,
    loops: 6,
    loopPitch: 100,
    wireDiameter: 8,
    hookDepth: 20,
    hookThroat: 3,
    hookWidth: 20,
  })
  expect(getBarStockDividerDimensions().clearBayBetweenLoops).toBeCloseTo(20, 6)
})

test("barstockdivider supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "barstockdivider_l800mm_h350mm_loopw90mm_loops7_pitch110mm_wired10mm_hookdepth24mm_hookthroat4mm_hookw25mm",
  )
  expect(parsed.fn).toBe("barstockdivider")
  if (parsed.fn !== "barstockdivider") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(barStockDividerModelPropsSchema.parse({})).toBeDefined()
})

test("barstockdivider rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("barstockdivider_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("barstockdivider_loopw80mm_pitch70mm"),
  ).toThrow()
})

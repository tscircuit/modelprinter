import { expect, test } from "bun:test"
import {
  getShelfDividerDimensions,
  modelDefinitionSchema,
  parseModelString,
  shelfDividerModelPropsSchema,
} from "../src"

test("shelfdivider resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "shelfdivider_h250mm_d450mm_wire5mm_crossbars3_pitch100mm_hooks2_hookgap400mm_hookid6mm_hookreturn20mm",
  )
  expect(parsed).toEqual({
    fn: "shelfdivider",
    height: 250,
    depth: 450,
    wireDiameter: 5,
    crossbars: 3,
    crossbarPitch: 100,
    hooks: 2,
    hookGap: 400,
    hookInnerDiameter: 6,
    hookReturnLength: 20,
  })
  expect(getShelfDividerDimensions().endOverhangPerSide).toBeCloseTo(25, 6)
})

test("shelfdivider supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "shelfdivider_h300mm_d500mm_wire6mm_hookgap440mm",
  )
  expect(parsed.fn).toBe("shelfdivider")
  if (parsed.fn !== "shelfdivider") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(shelfDividerModelPropsSchema.parse({})).toBeDefined()
})

test("shelfdivider rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("shelfdivider_spec(legacy)")).toThrow()
  expect(() => parseModelString("shelfdivider_d450mm_hookgap460mm")).toThrow()
})

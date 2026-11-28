import { expect, test } from "bun:test"
import {
  getJibCranePivotMountDimensions,
  jibCranePivotMountModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("jibcranepivotmount resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "jibcranepivotmount_w150mm_h250mm_reach120mm_wall12mm_pivotbores2_bore40mm_borepitch180mm_mounts4_hole14mm_pitchx110mm_pitchz200mm",
  )
  expect(parsed).toEqual({
    fn: "jibcranepivotmount",
    plateWidth: 150,
    plateHeight: 250,
    pivotReach: 120,
    wallThickness: 12,
    pivotBores: 2,
    pivotBoreDiameter: 40,
    pivotBorePitch: 180,
    mounts: 4,
    mountHoleDiameter: 14,
    mountPitchX: 110,
    mountPitchZ: 200,
  })
  expect(
    getJibCranePivotMountDimensions().clearSpanBetweenPivotLugs,
  ).toBeCloseTo(140, 6)
})

test("jibcranepivotmount supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "jibcranepivotmount_w180mm_h300mm_reach140mm_wall15mm_pivotbores2_bore45mm_borepitch210mm_mounts4_hole16mm_pitchx130mm_pitchz240mm",
  )
  expect(parsed.fn).toBe("jibcranepivotmount")
  if (parsed.fn !== "jibcranepivotmount") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(jibCranePivotMountModelPropsSchema.parse({})).toBeDefined()
})

test("jibcranepivotmount rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("jibcranepivotmount_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("jibcranepivotmount_h250mm_bore40mm_borepitch230mm"),
  ).toThrow()
})

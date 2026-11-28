import { expect, test } from "bun:test"
import {
  getPushCapDimensions,
  modelDefinitionSchema,
  parseModelString,
  pushCapModelPropsSchema,
} from "../src"

test("pushcap resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pushcap_shaftd4mm_rootid8mm_od10mm_h6mm_wall0.6mm_teeth8_toothl2.2mm_toothangle20deg_closedcap",
  )
  expect(parsed).toEqual({
    fn: "pushcap",
    shaftDiameter: 4,
    rootInnerDiameter: 8,
    outerDiameter: 10,
    height: 6,
    wallThickness: 0.6,
    teeth: 8,
    toothLength: 2.2,
    toothAngle: 20,
    closedCap: true,
  })
  expect(getPushCapDimensions().radialRimClearance).toBeCloseTo(1, 6)
})

test("pushcap supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pushcap_shaftd6mm_rootid11mm_od13.5mm_h8mm_wall0.8mm_teeth8_toothl2.8mm",
  )
  expect(parsed.fn).toBe("pushcap")
  if (parsed.fn !== "pushcap") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pushCapModelPropsSchema.parse({})).toBeDefined()
})

test("pushcap rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("pushcap_spec(legacy)")).toThrow()
  expect(() => parseModelString("pushcap_rootid10mm_od10mm")).toThrow()
})

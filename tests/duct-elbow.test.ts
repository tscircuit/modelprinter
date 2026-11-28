import { expect, test } from "bun:test"
import {
  ductElbowModelPropsSchema,
  getDuctElbowDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("ductelbow resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ductelbow_od150mm_rcenter150mm_angle90deg_wall0.8mm_segments5_seamh3mm_seamw6mm_crimpl25mm_crimpod148mm",
  )
  expect(parsed).toEqual({
    fn: "ductelbow",
    outerDiameter: 150,
    centerlineRadius: 150,
    bendAngle: 90,
    wallThickness: 0.8,
    segments: 5,
    seamHeight: 3,
    seamWidth: 6,
    crimpLength: 25,
    crimpOuterDiameter: 148,
  })
  expect(getDuctElbowDimensions().throatRadius).toBeCloseTo(75, 6)
})

test("ductelbow supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ductelbow_od200mm_rcenter200mm_crimpod198mm_angle45deg",
  )
  expect(parsed.fn).toBe("ductelbow")
  if (parsed.fn !== "ductelbow") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(ductElbowModelPropsSchema.parse({})).toBeDefined()
})

test("ductelbow rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("ductelbow_spec(legacy)")).toThrow()
  expect(() => parseModelString("ductelbow_od150mm_rcenter60mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  getWedgeLockWasherDimensions,
  modelDefinitionSchema,
  parseModelString,
  wedgeLockWasherModelPropsSchema,
} from "../src"

test("wedgelockwasher resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "wedgelockwasher_id6.4mm_od13.5mm_pairh2.5mm_parts2_cams12_camrise0.3mm_serrations24_serrationdepth0.15mm",
  )
  expect(parsed).toEqual({
    fn: "wedgelockwasher",
    innerDiameter: 6.4,
    outerDiameter: 13.5,
    pairHeight: 2.5,
    parts: 2,
    cams: 12,
    camRise: 0.3,
    serrations: 24,
    serrationDepth: 0.15,
  })
  expect(
    getWedgeLockWasherDimensions().singleWasherNominalThickness,
  ).toBeCloseTo(1.25, 6)
})

test("wedgelockwasher supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "wedgelockwasher_id8.4mm_od16.6mm_pairh2.5mm_cams14_serrations28",
  )
  expect(parsed.fn).toBe("wedgelockwasher")
  if (parsed.fn !== "wedgelockwasher") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(wedgeLockWasherModelPropsSchema.parse({})).toBeDefined()
})

test("wedgelockwasher rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("wedgelockwasher_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("wedgelockwasher_id6.4mm_od13.5mm_pairh1mm_camrise0.8mm"),
  ).toThrow()
})

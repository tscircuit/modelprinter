import { expect, test } from "bun:test"
import {
  flatWasherModelPropsSchema,
  getFlatWasherDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("flatwasher resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "flatwasher_standard(iso7089)_nominal6mm_id6.4mm_od12mm_h1.6mm",
  )
  expect(parsed).toEqual({
    fn: "flatwasher",
    standard: "iso7089",
    nominalSize: 6,
    innerDiameter: 6.4,
    outerDiameter: 12,
    thickness: 1.6,
  })
  expect(getFlatWasherDimensions().radialBearingWall).toBeCloseTo(2.8, 6)
})

test("flatwasher supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "flatwasher_standard(custom)_nominal8mm_id8.4mm_od16mm_h1.6mm",
  )
  expect(parsed.fn).toBe("flatwasher")
  if (parsed.fn !== "flatwasher") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(flatWasherModelPropsSchema.parse({})).toBeDefined()
})

test("flatwasher rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("flatwasher_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("flatwasher_id12mm_od10mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  fixtureLocatingSocketModelPropsSchema,
  getFixtureLocatingSocketDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("fixturelocatingsocket resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "fixturelocatingsocket_basew40mm_basel40mm_h25mm_entry20mm_socketdepth15mm_includedangle60deg_holes2_hole5.5mm_pitch30mm",
  )
  expect(parsed).toEqual({
    fn: "fixturelocatingsocket",
    baseWidth: 40,
    baseLength: 40,
    height: 25,
    entryDiameter: 20,
    socketDepth: 15,
    includedAngle: 60,
    holes: 2,
    holeDiameter: 5.5,
    holePitch: 30,
  })
  expect(getFixtureLocatingSocketDimensions().bottomFloorThickness).toBeCloseTo(
    10,
    6,
  )
})

test("fixturelocatingsocket supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "fixturelocatingsocket_basew50mm_basel50mm_entry24mm_pitch38mm",
  )
  expect(parsed.fn).toBe("fixturelocatingsocket")
  if (parsed.fn !== "fixturelocatingsocket") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(fixtureLocatingSocketModelPropsSchema.parse({})).toBeDefined()
})

test("fixturelocatingsocket rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("fixturelocatingsocket_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("fixturelocatingsocket_h15mm_socketdepth18mm"),
  ).toThrow()
})

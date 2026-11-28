import { expect, test } from "bun:test"
import {
  fixtureLocatingKeyModelPropsSchema,
  getFixtureLocatingKeyDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("fixturelocatingkey resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "fixturelocatingkey_l40mm_w12mm_h15mm_steph5mm_stepw8mm_holes2_hole4.5mm_pitch25mm_counterbore8mm_counterdepth4mm",
  )
  expect(parsed).toEqual({
    fn: "fixturelocatingkey",
    length: 40,
    width: 12,
    height: 15,
    stepHeight: 5,
    stepWidth: 8,
    holes: 2,
    holeDiameter: 4.5,
    holePitch: 25,
    counterboreDiameter: 8,
    counterboreDepth: 4,
  })
  expect(getFixtureLocatingKeyDimensions().lowerTenonHeight).toBeCloseTo(10, 6)
})

test("fixturelocatingkey supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "fixturelocatingkey_l50mm_w14mm_h18mm_stepw10mm_pitch32mm",
  )
  expect(parsed.fn).toBe("fixturelocatingkey")
  if (parsed.fn !== "fixturelocatingkey") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(fixtureLocatingKeyModelPropsSchema.parse({})).toBeDefined()
})

test("fixturelocatingkey rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("fixturelocatingkey_spec(legacy)")).toThrow()
  expect(() => parseModelString("fixturelocatingkey_w12mm_stepw14mm")).toThrow()
})

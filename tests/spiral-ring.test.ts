import { expect, test } from "bun:test"
import {
  getSpiralRingDimensions,
  modelDefinitionSchema,
  parseModelString,
  spiralRingModelPropsSchema,
} from "../src"

test("spiralring resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "spiralring_id20mm_od24mm_strip0.5mm_turns2_pitch0.5mm_endtapl3mm_freestate",
  )
  expect(parsed).toEqual({
    fn: "spiralring",
    innerDiameter: 20,
    outerDiameter: 24,
    stripThickness: 0.5,
    turns: 2,
    axialPitch: 0.5,
    endTaperLength: 3,
    freeState: true,
  })
  expect(getSpiralRingDimensions().radialSectionWidth).toBeCloseTo(2, 6)
})

test("spiralring supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "spiralring_id30mm_od35mm_strip0.6mm_turns3_pitch0.6mm_endtapl4mm",
  )
  expect(parsed.fn).toBe("spiralring")
  if (parsed.fn !== "spiralring") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(spiralRingModelPropsSchema.parse({})).toBeDefined()
})

test("spiralring rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("spiralring_spec(legacy)")).toThrow()
  expect(() => parseModelString("spiralring_id24mm_od24mm")).toThrow()
})

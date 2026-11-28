import { expect, test } from "bun:test"
import {
  getTBoltDimensions,
  modelDefinitionSchema,
  parseModelString,
  tBoltModelPropsSchema,
} from "../src"

test("tbolt resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "tbolt_spec(custom)_m6_l25mm_thread(full)_head(rectangular)_headw16mm_headl10mm_headh3mm_neckw6mm_neckh3mm",
  )
  expect(parsed).toEqual({
    fn: "tbolt",
    spec: "custom",
    threadDiameter: 6,
    studLength: 25,
    threadCoverage: "full",
    headProfile: "rectangular",
    headWidth: 16,
    headLength: 10,
    headHeight: 3,
    neckWidth: 6,
    neckHeight: 3,
  })
  expect(getTBoltDimensions().slotUnderhangPerSide).toBeCloseTo(5, 6)
})

test("tbolt supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "tbolt_spec(custom)_m8_l35mm_thread(full)_head(rectangular)_headw20mm_headl13mm_headh4.5mm_neckw8mm_neckh4mm",
  )
  expect(parsed.fn).toBe("tbolt")
  if (parsed.fn !== "tbolt") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(tBoltModelPropsSchema.parse({})).toBeDefined()
})

test("tbolt rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("tbolt_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("tbolt_m10_neckw8mm")).toThrow()
})

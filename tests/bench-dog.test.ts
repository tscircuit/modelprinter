import { expect, test } from "bun:test"
import {
  benchDogModelPropsSchema,
  getBenchDogDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("benchdog resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "benchdog_stem19mm_steml60mm_headw30mm_headt15mm_headh20mm_flatdepth4mm",
  )
  expect(parsed).toEqual({
    fn: "benchdog",
    stemDiameter: 19,
    stemLength: 60,
    headWidth: 30,
    headThickness: 15,
    headHeight: 20,
    flatDepth: 4,
  })
  expect(getBenchDogDimensions().overallLength).toBeCloseTo(80, 6)
})

test("benchdog supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "benchdog_stem20mm_steml75mm_headw32mm_headh25mm",
  )
  expect(parsed.fn).toBe("benchdog")
  if (parsed.fn !== "benchdog") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(benchDogModelPropsSchema.parse({})).toBeDefined()
})

test("benchdog rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("benchdog_spec(legacy)")).toThrow()
  expect(() => parseModelString("benchdog_stem25mm_headw20mm")).toThrow()
})

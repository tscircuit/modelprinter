import { expect, test } from "bun:test"
import {
  getSerratedGratingDimensions,
  modelDefinitionSchema,
  parseModelString,
  serratedGratingModelPropsSchema,
} from "../src"

test("serratedgrating resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "serratedgrating_l300mm_w200mm_h25mm_bart3mm_pitch25mm_crosst3mm_crosspitch50mm_toothh3mm_toothpitch6mm_crossh5mm",
  )
  expect(parsed).toEqual({
    fn: "serratedgrating",
    length: 300,
    width: 200,
    bearingBarHeight: 25,
    bearingBarThickness: 3,
    bearingBarPitch: 25,
    crossBarThickness: 3,
    crossBarPitch: 50,
    toothDepth: 3,
    toothPitch: 6,
    crossBarHeight: 5,
  })
  expect(getSerratedGratingDimensions().clearOpeningBetweenBars).toBeCloseTo(
    22,
    6,
  )
})

test("serratedgrating supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "serratedgrating_l400mm_w250mm_h30mm_bart4mm_pitch30mm_crosst4mm_crosspitch60mm_toothh3.5mm_toothpitch8mm_crossh6mm",
  )
  expect(parsed.fn).toBe("serratedgrating")
  if (parsed.fn !== "serratedgrating") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(serratedGratingModelPropsSchema.parse({})).toBeDefined()
})

test("serratedgrating rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("serratedgrating_spec(legacy)")).toThrow()
  expect(() => parseModelString("serratedgrating_bart30mm_pitch25mm")).toThrow()
})

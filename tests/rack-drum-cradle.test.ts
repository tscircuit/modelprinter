import { expect, test } from "bun:test"
import {
  getRackDrumCradleDimensions,
  modelDefinitionSchema,
  parseModelString,
  rackDrumCradleModelPropsSchema,
} from "../src"

test("rackdrumcradle resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rackdrumcradle_span600mm_depth400mm_arcr250mm_arcangle120deg_stockw40mm_stockt6mm_saddlew50mm_saddled20mm_saddlel40mm_holes4_hole9mm",
  )
  expect(parsed).toEqual({
    fn: "rackdrumcradle",
    span: 600,
    depth: 400,
    arcRadius: 250,
    arcAngle: 120,
    stockWidth: 40,
    stockThickness: 6,
    saddleWidth: 50,
    saddleDepth: 20,
    saddleLength: 40,
    holes: 4,
    holeDiameter: 9,
  })
  expect(getRackDrumCradleDimensions().clearBetweenSaddles).toBeCloseTo(520, 6)
})

test("rackdrumcradle supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rackdrumcradle_span900mm_depth450mm_arcr300mm_stockw50mm",
  )
  expect(parsed.fn).toBe("rackdrumcradle")
  if (parsed.fn !== "rackdrumcradle") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rackDrumCradleModelPropsSchema.parse({})).toBeDefined()
})

test("rackdrumcradle rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rackdrumcradle_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("rackdrumcradle_span600mm_saddlel320mm"),
  ).toThrow()
})

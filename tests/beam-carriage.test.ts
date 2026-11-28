import { expect, test } from "bun:test"
import {
  beamCarriageModelPropsSchema,
  getBeamCarriageDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("beamcarriage resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "beamcarriage_beamw100mm_beamt15mm_w200mm_h150mm_wheels4_wheeld60mm_wheelw25mm_axle12mm_wheelpitch100mm_eye20mm",
  )
  expect(parsed).toEqual({
    fn: "beamcarriage",
    beamFlangeWidth: 100,
    beamFlangeThickness: 15,
    carriageWidth: 200,
    carriageHeight: 150,
    wheels: 4,
    wheelDiameter: 60,
    wheelWidth: 25,
    axleDiameter: 12,
    wheelPitch: 100,
    loadEyeDiameter: 20,
  })
  expect(getBeamCarriageDimensions().sideClearancePerSide).toBeCloseTo(50, 6)
})

test("beamcarriage supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "beamcarriage_beamw120mm_beamt18mm_w240mm_h180mm_wheels4_wheeld72mm_wheelw28mm_axle16mm_wheelpitch120mm_eye24mm",
  )
  expect(parsed.fn).toBe("beamcarriage")
  if (parsed.fn !== "beamcarriage") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(beamCarriageModelPropsSchema.parse({})).toBeDefined()
})

test("beamcarriage rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("beamcarriage_spec(legacy)")).toThrow()
  expect(() => parseModelString("beamcarriage_wheeld60mm_axle60mm")).toThrow()
})

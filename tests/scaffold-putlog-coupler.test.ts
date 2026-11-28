import { expect, test } from "bun:test"
import {
  getScaffoldPutlogCouplerDimensions,
  modelDefinitionSchema,
  parseModelString,
  scaffoldPutlogCouplerModelPropsSchema,
} from "../src"

test("scaffoldputlogcoupler resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "scaffoldputlogcoupler_tubeod48.3mm_wrap180deg_saddlet6mm_saddlew40mm_hingepin8mm_clampm12_bearerw40mm_bearerd40mm_hookdepth20mm",
  )
  expect(parsed).toEqual({
    fn: "scaffoldputlogcoupler",
    tubeOuterDiameter: 48.3,
    wrapAngle: 180,
    saddleThickness: 6,
    saddleWidth: 40,
    hingePinDiameter: 8,
    clampThreadDiameter: 12,
    bearerWidth: 40,
    bearerDepth: 40,
    hookDepth: 20,
  })
  expect(getScaffoldPutlogCouplerDimensions().saddleOuterDiameter).toBeCloseTo(
    60.3,
    6,
  )
})

test("scaffoldputlogcoupler supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "scaffoldputlogcoupler_tubeod48.3mm_saddlew48mm_bearerw50mm",
  )
  expect(parsed.fn).toBe("scaffoldputlogcoupler")
  if (parsed.fn !== "scaffoldputlogcoupler") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(scaffoldPutlogCouplerModelPropsSchema.parse({})).toBeDefined()
})

test("scaffoldputlogcoupler rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("scaffoldputlogcoupler_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("scaffoldputlogcoupler_saddlew40mm_hingepin25mm"),
  ).toThrow()
})

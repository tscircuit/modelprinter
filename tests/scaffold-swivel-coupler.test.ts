import { expect, test } from "bun:test"
import {
  getScaffoldSwivelCouplerDimensions,
  modelDefinitionSchema,
  parseModelString,
  scaffoldSwivelCouplerModelPropsSchema,
} from "../src"

test("scaffoldswivelcoupler resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "scaffoldswivelcoupler_tubeod48.3mm_wrap180deg_saddlet6mm_saddlew40mm_centergap55mm_swivelpin12mm_hingepin8mm_clampm12_angle45deg",
  )
  expect(parsed).toEqual({
    fn: "scaffoldswivelcoupler",
    tubeOuterDiameter: 48.3,
    wrapAngle: 180,
    saddleThickness: 6,
    saddleWidth: 40,
    centerGap: 55,
    swivelPinDiameter: 12,
    hingePinDiameter: 8,
    clampThreadDiameter: 12,
    swivelAngle: 45,
  })
  expect(getScaffoldSwivelCouplerDimensions().swivelWebThickness).toBeCloseTo(
    6.7,
    6,
  )
})

test("scaffoldswivelcoupler supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "scaffoldswivelcoupler_tubeod48.3mm_centergap60mm_angle60deg",
  )
  expect(parsed.fn).toBe("scaffoldswivelcoupler")
  if (parsed.fn !== "scaffoldswivelcoupler") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(scaffoldSwivelCouplerModelPropsSchema.parse({})).toBeDefined()
})

test("scaffoldswivelcoupler rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("scaffoldswivelcoupler_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("scaffoldswivelcoupler_tubeod48.3mm_centergap42mm"),
  ).toThrow()
})

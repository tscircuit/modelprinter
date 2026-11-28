import { expect, test } from "bun:test"
import {
  getScaffoldRightAngleCouplerDimensions,
  modelDefinitionSchema,
  parseModelString,
  scaffoldRightAngleCouplerModelPropsSchema,
} from "../src"

test("scaffoldrightanglecoupler resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "scaffoldrightanglecoupler_tubeod48.3mm_wrap180deg_saddlet6mm_saddlew40mm_centergap55mm_angle90deg_hingepin8mm_clampm12",
  )
  expect(parsed).toEqual({
    fn: "scaffoldrightanglecoupler",
    tubeOuterDiameter: 48.3,
    wrapAngle: 180,
    saddleThickness: 6,
    saddleWidth: 40,
    centerGap: 55,
    crossingAngle: 90,
    hingePinDiameter: 8,
    clampThreadDiameter: 12,
  })
  expect(
    getScaffoldRightAngleCouplerDimensions().webClearanceBetweenTubes,
  ).toBeCloseTo(6.7, 6)
})

test("scaffoldrightanglecoupler supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "scaffoldrightanglecoupler_tubeod60.3mm_centergap68mm_saddlew45mm",
  )
  expect(parsed.fn).toBe("scaffoldrightanglecoupler")
  if (parsed.fn !== "scaffoldrightanglecoupler") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(scaffoldRightAngleCouplerModelPropsSchema.parse({})).toBeDefined()
})

test("scaffoldrightanglecoupler rejects parenthesized selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("scaffoldrightanglecoupler_spec(legacy)"),
  ).toThrow()
  expect(() =>
    parseModelString("scaffoldrightanglecoupler_tubeod48.3mm_centergap40mm"),
  ).toThrow()
})

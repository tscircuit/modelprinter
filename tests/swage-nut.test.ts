import { expect, test } from "bun:test"
import {
  getSwageNutDimensions,
  modelDefinitionSchema,
  parseModelString,
  swageNutModelPropsSchema,
} from "../src"

test("swagenut resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "swagenut_threadd4mm_bodyod7mm_bodyh3mm_neckod5mm_neckl2mm_neckid4.3mm_flangeod8mm_flangeh1mm_unset",
  )
  expect(parsed).toEqual({
    fn: "swagenut",
    threadDiameter: 4,
    bodyOuterDiameter: 7,
    bodyHeight: 3,
    neckOuterDiameter: 5,
    neckLength: 2,
    neckInnerDiameter: 4.3,
    flangeOuterDiameter: 8,
    flangeHeight: 1,
    unset: true,
  })
  expect(getSwageNutDimensions().totalAxialHeight).toBeCloseTo(6, 6)
})

test("swagenut supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "swagenut_threadd5mm_bodyod9mm_neckod6.5mm_neckid5.3mm_flangeod10mm",
  )
  expect(parsed.fn).toBe("swagenut")
  if (parsed.fn !== "swagenut") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(swageNutModelPropsSchema.parse({})).toBeDefined()
})

test("swagenut rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("swagenut_spec(legacy)")).toThrow()
  expect(() => parseModelString("swagenut_bodyod7mm_flangeod6mm")).toThrow()
})

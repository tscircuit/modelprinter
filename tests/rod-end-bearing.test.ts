import { expect, test } from "bun:test"
import {
  getRodEndBearingDimensions,
  modelDefinitionSchema,
  parseModelString,
  rodEndBearingModelPropsSchema,
} from "../src"

test("rodendbearing resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rodendbearing_bore8mm_m8_bodyw20mm_threadgender(male)_shankl25mm",
  )
  expect(parsed).toEqual({
    fn: "rodendbearing",
    boreDiameter: 8,
    threadSize: 8,
    housingOuterWidth: 20,
    threadGender: "male",
    shankLength: 25,
  })
  expect(getRodEndBearingDimensions().eyeRingRadialWall).toBeCloseTo(6, 6)
})

test("rodendbearing supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rodendbearing_bore10mm_m10_bodyw26mm_threadgender(female)_shankl30mm",
  )
  expect(parsed.fn).toBe("rodendbearing")
  if (parsed.fn !== "rodendbearing") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rodEndBearingModelPropsSchema.parse({})).toBeDefined()
})

test("rodendbearing rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("rodendbearing_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("rodendbearing_bore18mm_bodyw20mm")).toThrow()
})

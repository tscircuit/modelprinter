import { expect, test } from "bun:test"
import {
  getStrapClampHeelDimensions,
  modelDefinitionSchema,
  parseModelString,
  strapClampHeelModelPropsSchema,
} from "../src"

test("strapclampheel resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "strapclampheel_basel40mm_basew30mm_h30mm_seatr10mm_seatdepth5mm_keyw12mm_keyh6mm_keyl30mm",
  )
  expect(parsed).toEqual({
    fn: "strapclampheel",
    baseLength: 40,
    baseWidth: 30,
    height: 30,
    seatRadius: 10,
    seatDepth: 5,
    keyWidth: 12,
    keyHeight: 6,
    keyLength: 30,
  })
  expect(getStrapClampHeelDimensions().saddleFloorElevation).toBeCloseTo(25, 6)
})

test("strapclampheel supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "strapclampheel_basel50mm_basew36mm_h38mm_keyw14mm",
  )
  expect(parsed.fn).toBe("strapclampheel")
  if (parsed.fn !== "strapclampheel") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(strapClampHeelModelPropsSchema.parse({})).toBeDefined()
})

test("strapclampheel rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("strapclampheel_spec(legacy)")).toThrow()
  expect(() => parseModelString("strapclampheel_basew30mm_keyw32mm")).toThrow()
})

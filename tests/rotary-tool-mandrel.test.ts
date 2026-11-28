import { expect, test } from "bun:test"
import {
  getRotaryToolMandrelDimensions,
  modelDefinitionSchema,
  parseModelString,
  rotaryToolMandrelModelPropsSchema,
} from "../src"

test("rotarytoolmandrel resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rotarytoolmandrel_shank3mm_shankl35mm_l45mm_bossd5mm_bossl6mm_head8mm_headh4mm_m2",
  )
  expect(parsed).toEqual({
    fn: "rotarytoolmandrel",
    shankDiameter: 3,
    shankLength: 35,
    overallLength: 45,
    bossDiameter: 5,
    bossLength: 6,
    headDiameter: 8,
    headHeight: 4,
    screwThreadDiameter: 2,
  })
  expect(getRotaryToolMandrelDimensions().clampingWasherAnnulus).toBeCloseTo(
    1.5,
    6,
  )
})

test("rotarytoolmandrel supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rotarytoolmandrel_shank3.175mm_shankl38mm_l50mm_bossd6mm_head10mm",
  )
  expect(parsed.fn).toBe("rotarytoolmandrel")
  if (parsed.fn !== "rotarytoolmandrel") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rotaryToolMandrelModelPropsSchema.parse({})).toBeDefined()
})

test("rotarytoolmandrel rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rotarytoolmandrel_spec(legacy)")).toThrow()
  expect(() => parseModelString("rotarytoolmandrel_bossd5mm_head4mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  getSanitaryBlankCapDimensions,
  modelDefinitionSchema,
  parseModelString,
  sanitaryBlankCapModelPropsSchema,
} from "../src"

test("sanitaryblankcap resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "sanitaryblankcap_flangeod50.5mm_t3mm_rimangle20deg_seatod43.5mm_beveledplate",
  )
  expect(parsed).toEqual({
    fn: "sanitaryblankcap",
    flangeOuterDiameter: 50.5,
    plateThickness: 3,
    rimAngle: 20,
    gasketSeatDiameter: 43.5,
    beveledPlate: true,
  })
  expect(getSanitaryBlankCapDimensions().rimRadialWidth).toBeCloseTo(3.5, 6)
})

test("sanitaryblankcap supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "sanitaryblankcap_flangeod64mm_t4mm_rimangle20deg_seatod56.5mm",
  )
  expect(parsed.fn).toBe("sanitaryblankcap")
  if (parsed.fn !== "sanitaryblankcap") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(sanitaryBlankCapModelPropsSchema.parse({})).toBeDefined()
})

test("sanitaryblankcap rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("sanitaryblankcap_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("sanitaryblankcap_flangeod50.5mm_seatod51mm"),
  ).toThrow()
})

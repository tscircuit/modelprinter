import { expect, test } from "bun:test"
import {
  cableFlagModelPropsSchema,
  getCableFlagDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("cableflag resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "cableflag_w25mm_h15mm_t1mm_clipid6mm_arc240deg_offset4mm",
  )
  expect(parsed).toEqual({
    fn: "cableflag",
    flagWidth: 25,
    flagHeight: 15,
    thickness: 1,
    clipInnerDiameter: 6,
    clipArcAngle: 240,
    neckOffset: 4,
  })
  expect(getCableFlagDimensions().clipOuterDiameter).toBeCloseTo(8, 6)
})

test("cableflag supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "cableflag_w35mm_h18mm_clipid8mm_arc250deg_offset5mm",
  )
  expect(parsed.fn).toBe("cableflag")
  if (parsed.fn !== "cableflag") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(cableFlagModelPropsSchema.parse({})).toBeDefined()
})

test("cableflag rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("cableflag_spec(legacy)")).toThrow()
  expect(() => parseModelString("cableflag_w25mm_h15mm_t8mm")).toThrow()
})

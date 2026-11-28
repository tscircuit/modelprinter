import { expect, test } from "bun:test"
import {
  diamondLocatingPinModelPropsSchema,
  getDiamondLocatingPinDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("diamondlocatingpin resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "diamondlocatingpin_shank12mm_shankl20mm_h35mm_tipod10mm_tipl10mm_flataf6mm_m8_threadl10mm_shoulder16mm",
  )
  expect(parsed).toEqual({
    fn: "diamondlocatingpin",
    shankDiameter: 12,
    shankLength: 20,
    overallHeight: 35,
    tipOuterDiameter: 10,
    tipLength: 10,
    flatAcrossFlats: 6,
    threadDiameter: 8,
    threadLength: 10,
    shoulderDiameter: 16,
  })
  expect(getDiamondLocatingPinDimensions().collarHeight).toBeCloseTo(5, 6)
})

test("diamondlocatingpin supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "diamondlocatingpin_shank14mm_h40mm_tipod12mm_flataf8mm_shoulder20mm",
  )
  expect(parsed.fn).toBe("diamondlocatingpin")
  if (parsed.fn !== "diamondlocatingpin") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(diamondLocatingPinModelPropsSchema.parse({})).toBeDefined()
})

test("diamondlocatingpin rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("diamondlocatingpin_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("diamondlocatingpin_tipod10mm_flataf11mm"),
  ).toThrow()
})

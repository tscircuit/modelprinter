import { expect, test } from "bun:test"
import {
  getToeboardClipDimensions,
  modelDefinitionSchema,
  parseModelString,
  toeboardClipModelPropsSchema,
} from "../src"

test("toeboardclip resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "toeboardclip_postod40mm_boardt20mm_h75mm_w60mm_t3mm_pocketd30mm_pocketl40mm_m6",
  )
  expect(parsed).toEqual({
    fn: "toeboardclip",
    postOuterDiameter: 40,
    boardThickness: 20,
    height: 75,
    width: 60,
    stripThickness: 3,
    pocketDepth: 30,
    pocketLength: 40,
    clampThreadDiameter: 6,
  })
  expect(getToeboardClipDimensions().outerSaddleDiameter).toBeCloseTo(46, 6)
})

test("toeboardclip supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "toeboardclip_postod48.3mm_boardt25mm_h90mm_w72mm",
  )
  expect(parsed.fn).toBe("toeboardclip")
  if (parsed.fn !== "toeboardclip") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(toeboardClipModelPropsSchema.parse({})).toBeDefined()
})

test("toeboardclip rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("toeboardclip_spec(legacy)")).toThrow()
  expect(() => parseModelString("toeboardclip_w60mm_postod65mm")).toThrow()
})

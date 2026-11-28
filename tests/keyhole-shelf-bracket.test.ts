import { expect, test } from "bun:test"
import {
  getKeyholeShelfBracketDimensions,
  keyholeShelfBracketModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("keyholeshelfbracket resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "keyholeshelfbracket_l300mm_h150mm_t3mm_edgeflange15mm_hooks3_pitch25mm_hookw7.5mm_hookh8mm_hookdepth10mm_throat3mm",
  )
  expect(parsed).toEqual({
    fn: "keyholeshelfbracket",
    length: 300,
    height: 150,
    thickness: 3,
    edgeFlangeWidth: 15,
    hooks: 3,
    hookPitch: 25,
    hookWidth: 7.5,
    hookHeight: 8,
    hookDepth: 10,
    throatWidth: 3,
  })
  expect(getKeyholeShelfBracketDimensions().hookSpanHeight).toBeCloseTo(58, 6)
})

test("keyholeshelfbracket supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "keyholeshelfbracket_l400mm_h200mm_hooks4_pitch38mm",
  )
  expect(parsed.fn).toBe("keyholeshelfbracket")
  if (parsed.fn !== "keyholeshelfbracket") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(keyholeShelfBracketModelPropsSchema.parse({})).toBeDefined()
})

test("keyholeshelfbracket rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("keyholeshelfbracket_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("keyholeshelfbracket_h150mm_hooks4_pitch60mm"),
  ).toThrow()
})

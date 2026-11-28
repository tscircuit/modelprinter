import { expect, test } from "bun:test"
import {
  getTankLegBracketDimensions,
  modelDefinitionSchema,
  parseModelString,
  tankLegBracketModelPropsSchema,
} from "../src"

test("tanklegbracket resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "tanklegbracket_tankod600mm_padw120mm_padh150mm_padt8mm_socketentry60mm_socketbottom50mm_socketdepth100mm_socketwall5mm_crossbolt12mm_boltz50mm",
  )
  expect(parsed).toEqual({
    fn: "tanklegbracket",
    tankOuterDiameter: 600,
    padWidth: 120,
    padHeight: 150,
    padThickness: 8,
    socketEntryWidth: 60,
    socketBottomWidth: 50,
    socketDepth: 100,
    socketWall: 5,
    crossBoltDiameter: 12,
    crossBoltElevation: 50,
  })
  expect(getTankLegBracketDimensions().socketTaperDifference).toBeCloseTo(10, 6)
})

test("tanklegbracket supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "tanklegbracket_tankod800mm_padw140mm_padh180mm_padt10mm_socketentry70mm_socketbottom58mm_socketdepth120mm_socketwall6mm_crossbolt14mm_boltz60mm",
  )
  expect(parsed.fn).toBe("tanklegbracket")
  if (parsed.fn !== "tanklegbracket") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(tankLegBracketModelPropsSchema.parse({})).toBeDefined()
})

test("tanklegbracket rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("tanklegbracket_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("tanklegbracket_socketentry50mm_socketbottom60mm"),
  ).toThrow()
})

import { expect, test } from "bun:test"
import {
  getRectRoundTransitionDimensions,
  modelDefinitionSchema,
  parseModelString,
  rectRoundTransitionModelPropsSchema,
} from "../src"

test("rectroundtransition resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rectroundtransition_inw200mm_inh100mm_outod150mm_l200mm_wall0.8mm_offsetx0mm_offsety0mm_flange20mm_holes4_hole6.6mm_pitchx220mm_pitchy120mm",
  )
  expect(parsed).toEqual({
    fn: "rectroundtransition",
    inletWidth: 200,
    inletHeight: 100,
    outletOuterDiameter: 150,
    length: 200,
    wallThickness: 0.8,
    offsetX: 0,
    offsetY: 0,
    flangeWidth: 20,
    holes: 4,
    holeDiameter: 6.6,
    pitchX: 220,
    pitchY: 120,
  })
  expect(getRectRoundTransitionDimensions().flangeOuterWidth).toBeCloseTo(
    240,
    6,
  )
})

test("rectroundtransition supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rectroundtransition_inw250mm_inh150mm_outod180mm_offsetx15mm_pitchx270mm_pitchy170mm",
  )
  expect(parsed.fn).toBe("rectroundtransition")
  if (parsed.fn !== "rectroundtransition") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rectRoundTransitionModelPropsSchema.parse({})).toBeDefined()
})

test("rectroundtransition rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rectroundtransition_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("rectroundtransition_inw200mm_flange10mm_pitchx230mm"),
  ).toThrow()
})

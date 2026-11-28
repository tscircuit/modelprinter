import { expect, test } from "bun:test"
import {
  ductGrilleModelPropsSchema,
  getDuctGrilleDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("ductgrille resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ductgrille_facew250mm_faceh150mm_neckw220mm_neckh120mm_depth15mm_bars15_bart2mm_pitch15mm_mounts4_hole5.5mm_pitchx235mm_pitchy135mm",
  )
  expect(parsed).toEqual({
    fn: "ductgrille",
    faceWidth: 250,
    faceHeight: 150,
    neckWidth: 220,
    neckHeight: 120,
    neckDepth: 15,
    bars: 15,
    barThickness: 2,
    barPitch: 15,
    mounts: 4,
    holeDiameter: 5.5,
    pitchX: 235,
    pitchY: 135,
  })
  expect(getDuctGrilleDimensions().flangeMarginX).toBeCloseTo(15, 6)
})

test("ductgrille supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ductgrille_facew300mm_faceh200mm_neckw260mm_neckh160mm_pitchx280mm_pitchy180mm",
  )
  expect(parsed.fn).toBe("ductgrille")
  if (parsed.fn !== "ductgrille") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(ductGrilleModelPropsSchema.parse({})).toBeDefined()
})

test("ductgrille rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("ductgrille_spec(legacy)")).toThrow()
  expect(() => parseModelString("ductgrille_facew250mm_neckw248mm")).toThrow()
})

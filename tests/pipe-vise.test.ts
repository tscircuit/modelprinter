import { expect, test } from "bun:test"
import {
  getPipeViseDimensions,
  modelDefinitionSchema,
  parseModelString,
  pipeViseModelPropsSchema,
} from "../src"

test("pipevise resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pipevise_capacity50mm_jawvangle90deg_jaww25mm_basew100mm_basel120mm_h150mm_mounts4_hole8.5mm_pitchx70mm_pitchy90mm",
  )
  expect(parsed).toEqual({
    fn: "pipevise",
    pipeCapacity: 50,
    jawVAngle: 90,
    jawWidth: 25,
    baseWidth: 100,
    baseLength: 120,
    height: 150,
    mounts: 4,
    holeDiameter: 8.5,
    pitchX: 70,
    pitchY: 90,
  })
  expect(getPipeViseDimensions().throatMarginX).toBeCloseTo(25, 6)
})

test("pipevise supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pipevise_capacity75mm_basew130mm_basel150mm_h190mm_pitchx95mm_pitchy115mm",
  )
  expect(parsed.fn).toBe("pipevise")
  if (parsed.fn !== "pipevise") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pipeViseModelPropsSchema.parse({})).toBeDefined()
})

test("pipevise rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("pipevise_spec(legacy)")).toThrow()
  expect(() => parseModelString("pipevise_capacity95mm_basew100mm")).toThrow()
})

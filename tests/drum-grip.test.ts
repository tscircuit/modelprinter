import { expect, test } from "bun:test"
import {
  drumGripModelPropsSchema,
  getDrumGripDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("drumgrip resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "drumgrip_span600mm_h300mm_jaww40mm_jawt12mm_jawlip8mm_pivot12mm_upperhole25mm_armt10mm",
  )
  expect(parsed).toEqual({
    fn: "drumgrip",
    span: 600,
    height: 300,
    jawWidth: 40,
    jawThickness: 12,
    jawLipDepth: 8,
    pivotDiameter: 12,
    upperHoleDiameter: 25,
    armThickness: 10,
  })
  expect(getDrumGripDimensions().innerChimeCatchSpan).toBeCloseTo(584, 6)
})

test("drumgrip supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "drumgrip_span650mm_h340mm_jaww50mm_upperhole30mm",
  )
  expect(parsed.fn).toBe("drumgrip")
  if (parsed.fn !== "drumgrip") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(drumGripModelPropsSchema.parse({})).toBeDefined()
})

test("drumgrip rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("drumgrip_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("drumgrip_span600mm_h20mm_upperhole25mm"),
  ).toThrow()
})

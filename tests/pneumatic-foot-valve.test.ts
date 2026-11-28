import { expect, test } from "bun:test"
import {
  getPneumaticFootValveDimensions,
  modelDefinitionSchema,
  parseModelString,
  pneumaticFootValveModelPropsSchema,
} from "../src"

test("pneumaticfootvalve resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pneumaticfootvalve_portbore11mm_l180mm_w80mm_h45mm_holes4_holepx140mm_holepy50mm_holed5mm_singlehinged_rearrow",
  )
  expect(parsed).toEqual({
    fn: "pneumaticfootvalve",
    portBore: 11,
    length: 180,
    width: 80,
    height: 45,
    mountHoles: 4,
    holePitchX: 140,
    holePitchY: 50,
    mountHoleDiameter: 5,
    singleHingedPedal: true,
    rearPortRow: true,
  })
  expect(getPneumaticFootValveDimensions().baseEdgeMarginX).toBeCloseTo(20, 6)
})

test("pneumaticfootvalve supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pneumaticfootvalve_portbore13mm_l210mm_w95mm_h55mm_holes4_holepx170mm_holepy65mm_holed6.6mm",
  )
  expect(parsed.fn).toBe("pneumaticfootvalve")
  if (parsed.fn !== "pneumaticfootvalve") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pneumaticFootValveModelPropsSchema.parse({})).toBeDefined()
})

test("pneumaticfootvalve rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("pneumaticfootvalve_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("pneumaticfootvalve_l180mm_holepx178mm_holed5mm"),
  ).toThrow()
})

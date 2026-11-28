import { expect, test } from "bun:test"
import {
  getToolholderWedgeDimensions,
  modelDefinitionSchema,
  parseModelString,
  toolholderWedgeModelPropsSchema,
} from "../src"

test("toolholderwedge resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "toolholderwedge_l50mm_w25mm_h20mm_tip9.4mm_wedgeangle12deg_holes2_hole6.6mm_pitch30mm_captived10mm_captivedepth5mm",
  )
  expect(parsed).toEqual({
    fn: "toolholderwedge",
    length: 50,
    width: 25,
    height: 20,
    tipThickness: 9.4,
    wedgeAngle: 12,
    holes: 2,
    holeDiameter: 6.6,
    holePitch: 30,
    captiveCounterboreDiameter: 10,
    captiveCounterboreDepth: 5,
  })
  expect(getToolholderWedgeDimensions().taperStepWidth).toBeCloseTo(15.6, 6)
})

test("toolholderwedge supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "toolholderwedge_l65mm_w30mm_tip11mm_pitch40mm",
  )
  expect(parsed.fn).toBe("toolholderwedge")
  if (parsed.fn !== "toolholderwedge") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(toolholderWedgeModelPropsSchema.parse({})).toBeDefined()
})

test("toolholderwedge rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("toolholderwedge_spec(legacy)")).toThrow()
  expect(() => parseModelString("toolholderwedge_w25mm_tip28mm")).toThrow()
})

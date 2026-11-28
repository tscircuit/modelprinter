import { expect, test } from "bun:test"
import {
  getWeldTorchHolderDimensions,
  modelDefinitionSchema,
  parseModelString,
  weldTorchHolderModelPropsSchema,
} from "../src"

test("weldtorchholder resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "weldtorchholder_span60mm_vangle90deg_vdepth12.5mm_saddles2_saddlew15mm_base80mm_baset8mm_pivot8mm_angle30deg_mounts4_hole6.6mm_pitchx60mm_pitchy40mm",
  )
  expect(parsed).toEqual({
    fn: "weldtorchholder",
    saddleSpan: 60,
    vGrooveAngle: 90,
    vGrooveDepth: 12.5,
    saddles: 2,
    saddleWidth: 15,
    baseSize: 80,
    baseThickness: 8,
    pivotPinDiameter: 8,
    tiltAngle: 30,
    mounts: 4,
    holeDiameter: 6.6,
    pitchX: 60,
    pitchY: 40,
  })
  expect(getWeldTorchHolderDimensions().innerSaddleClearGap).toBeCloseTo(45, 6)
})

test("weldtorchholder supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "weldtorchholder_span80mm_base100mm_pitchx80mm_angle45deg",
  )
  expect(parsed.fn).toBe("weldtorchholder")
  if (parsed.fn !== "weldtorchholder") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(weldTorchHolderModelPropsSchema.parse({})).toBeDefined()
})

test("weldtorchholder rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("weldtorchholder_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("weldtorchholder_base60mm_pitchx58mm_hole6.6mm"),
  ).toThrow()
})

import { expect, test } from "bun:test"
import {
  getRotarySelectorDimensions,
  modelDefinitionSchema,
  parseModelString,
  rotarySelectorModelPropsSchema,
} from "../src"

test("rotaryselector resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rotaryselector_cutout22.5mm_headod30mm_l45mm_positions3_throw45deg_pointerknob_threadnut",
  )
  expect(parsed).toEqual({
    fn: "rotaryselector",
    panelCutoutDiameter: 22.5,
    bezelOuterDiameter: 30,
    overallLength: 45,
    positions: 3,
    throwAngle: 45,
    pointerKnob: true,
    threadNutMount: true,
  })
  expect(getRotarySelectorDimensions().totalAngularSweep).toBeCloseTo(90, 6)
})

test("rotaryselector supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rotaryselector_cutout22.5mm_headod35mm_l52mm_positions4_throw30deg",
  )
  expect(parsed.fn).toBe("rotaryselector")
  if (parsed.fn !== "rotaryselector") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rotarySelectorModelPropsSchema.parse({})).toBeDefined()
})

test("rotaryselector rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rotaryselector_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("rotaryselector_cutout30mm_headod30mm"),
  ).toThrow()
})

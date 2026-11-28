import { expect, test } from "bun:test"
import {
  chuckJawModelPropsSchema,
  getChuckJawDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("chuckjaw resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "chuckjaw_l60mm_w25mm_h30mm_steps3_steph10mm_stepl20mm_rackpitch2mm_rackdepth1mm_teeth30_mounts2_hole6.6mm_pitch30mm",
  )
  expect(parsed).toEqual({
    fn: "chuckjaw",
    length: 60,
    width: 25,
    height: 30,
    steps: 3,
    stepHeight: 10,
    stepLength: 20,
    rackPitch: 2,
    rackDepth: 1,
    teeth: 30,
    mounts: 2,
    holeDiameter: 6.6,
    mountPitch: 30,
  })
  expect(getChuckJawDimensions().effectiveBodyRootHeight).toBeCloseTo(29, 6)
})

test("chuckjaw supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "chuckjaw_l80mm_w30mm_h36mm_stepl24mm_pitch40mm",
  )
  expect(parsed.fn).toBe("chuckjaw")
  if (parsed.fn !== "chuckjaw") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(chuckJawModelPropsSchema.parse({})).toBeDefined()
})

test("chuckjaw rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("chuckjaw_spec(legacy)")).toThrow()
  expect(() => parseModelString("chuckjaw_l60mm_pitch56mm_hole6.6mm")).toThrow()
})

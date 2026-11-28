import { expect, test } from "bun:test"
import {
  diaphragmValveModelPropsSchema,
  getDiaphragmValveDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("diaphragmvalve resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "diaphragmvalve_bore25mm_l120mm_handwheelod70mm_spigotod28mm_bonnetw80mm_h100mm_weirbody_inline",
  )
  expect(parsed).toEqual({
    fn: "diaphragmvalve",
    boreDiameter: 25,
    bodyLength: 120,
    handwheelDiameter: 70,
    spigotOuterDiameter: 28,
    bonnetWidth: 80,
    overallHeight: 100,
    weirBody: true,
    inlineMount: true,
  })
  expect(getDiaphragmValveDimensions().spigotWallThickness).toBeCloseTo(1.5, 6)
})

test("diaphragmvalve supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "diaphragmvalve_bore32mm_l150mm_handwheelod90mm_spigotod36mm_bonnetw96mm_h125mm",
  )
  expect(parsed.fn).toBe("diaphragmvalve")
  if (parsed.fn !== "diaphragmvalve") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(diaphragmValveModelPropsSchema.parse({})).toBeDefined()
})

test("diaphragmvalve rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("diaphragmvalve_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("diaphragmvalve_bore28mm_spigotod28mm"),
  ).toThrow()
})

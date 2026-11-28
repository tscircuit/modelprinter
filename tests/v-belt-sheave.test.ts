import { expect, test } from "bun:test"
import {
  getVBeltSheaveDimensions,
  modelDefinitionSchema,
  parseModelString,
  vBeltSheaveModelPropsSchema,
} from "../src"

test("vbeltsheave resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "vbeltsheave_od80mm_bore12mm_w20mm_groovew12mm_profile(customv)_grooveangle40deg_groovedepth6mm_mount(keyway)_keyw4mm",
  )
  expect(parsed).toEqual({
    fn: "vbeltsheave",
    outerDiameter: 80,
    boreDiameter: 12,
    rimWidth: 20,
    grooveTopWidth: 12,
    beltProfile: "customv",
    grooveAngle: 40,
    grooveDepth: 6,
    mountStyle: "keyway",
    keywayWidth: 4,
  })
  expect(getVBeltSheaveDimensions().grooveRootDiameter).toBeCloseTo(68, 6)
})

test("vbeltsheave supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "vbeltsheave_od100mm_bore16mm_w24mm_groovew13mm_profile(spa)_grooveangle38deg_groovedepth8mm_mount(keyway)_keyw5mm",
  )
  expect(parsed.fn).toBe("vbeltsheave")
  if (parsed.fn !== "vbeltsheave") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(vBeltSheaveModelPropsSchema.parse({})).toBeDefined()
})

test("vbeltsheave rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("vbeltsheave_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("vbeltsheave_w12mm_groovew14mm")).toThrow()
})

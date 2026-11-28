import { expect, test } from "bun:test"
import {
  boringBarHolderModelPropsSchema,
  getBoringBarHolderDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("boringbarholder resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "boringbarholder_l80mm_w50mm_h40mm_bore20mm_borez25mm_splitw3mm_clampholes2_clampm6_clamppitch50mm_mounts2_mountbore6.6mm_mountpitch60mm",
  )
  expect(parsed).toEqual({
    fn: "boringbarholder",
    length: 80,
    width: 50,
    height: 40,
    boreDiameter: 20,
    boreZ: 25,
    splitSlotWidth: 3,
    clampHoles: 2,
    clampThreadDiameter: 6,
    clampPitch: 50,
    mounts: 2,
    mountBoreDiameter: 6.6,
    mountPitch: 60,
  })
  expect(getBoringBarHolderDimensions().upperCapLigament).toBeCloseTo(5, 6)
})

test("boringbarholder supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "boringbarholder_l100mm_w60mm_h50mm_bore25mm_clamppitch65mm_mountpitch75mm",
  )
  expect(parsed.fn).toBe("boringbarholder")
  if (parsed.fn !== "boringbarholder") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(boringBarHolderModelPropsSchema.parse({})).toBeDefined()
})

test("boringbarholder rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("boringbarholder_spec(legacy)")).toThrow()
  expect(() => parseModelString("boringbarholder_w50mm_bore48mm")).toThrow()
})

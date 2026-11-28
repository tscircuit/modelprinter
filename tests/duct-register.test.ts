import { expect, test } from "bun:test"
import {
  ductRegisterModelPropsSchema,
  getDuctRegisterDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("ductregister resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ductregister_facew250mm_faceh150mm_neckw220mm_neckh120mm_depth40mm_framet2mm_blades8_bladew20mm_bladet1mm_pitch15mm_angle45deg_mounts4_hole5.5mm_pitchx235mm_pitchy135mm",
  )
  expect(parsed).toEqual({
    fn: "ductregister",
    faceWidth: 250,
    faceHeight: 150,
    neckWidth: 220,
    neckHeight: 120,
    depth: 40,
    frameThickness: 2,
    blades: 8,
    bladeWidth: 20,
    bladeThickness: 1,
    bladePitch: 15,
    bladeAngle: 45,
    mounts: 4,
    holeDiameter: 5.5,
    pitchX: 235,
    pitchY: 135,
  })
  expect(getDuctRegisterDimensions().bezelWidthMargin).toBeCloseTo(15, 6)
})

test("ductregister supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ductregister_facew300mm_faceh200mm_neckw260mm_neckh160mm_pitchx280mm_pitchy180mm",
  )
  expect(parsed.fn).toBe("ductregister")
  if (parsed.fn !== "ductregister") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(ductRegisterModelPropsSchema.parse({})).toBeDefined()
})

test("ductregister rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("ductregister_spec(legacy)")).toThrow()
  expect(() => parseModelString("ductregister_facew250mm_neckw248mm")).toThrow()
})

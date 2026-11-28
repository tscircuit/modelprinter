import { expect, test } from "bun:test"
import {
  cartridgeMountModelPropsSchema,
  getCartridgeMountDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("cartridgemount resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "cartridgemount_seatd50mm_l220mm_rails2_railw15mm_railh15mm_railpitch40mm_frontt8mm_frontbore15mm_mounts4_hole6.6mm_pitchx180mm_pitchy60mm",
  )
  expect(parsed).toEqual({
    fn: "cartridgemount",
    cartridgeSeatDiameter: 50,
    overallLength: 220,
    rails: 2,
    railWidth: 15,
    railHeight: 15,
    railPitch: 40,
    frontPlateThickness: 8,
    frontNozzleBore: 15,
    mounts: 4,
    mountHoleDiameter: 6.6,
    mountPitchX: 180,
    mountPitchY: 60,
  })
  expect(getCartridgeMountDimensions().usableBarrelChamberLength).toBeCloseTo(
    212,
    6,
  )
})

test("cartridgemount supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "cartridgemount_seatd65mm_l260mm_rails2_railw18mm_railh18mm_railpitch50mm_frontt10mm_frontbore20mm_mounts4_hole6.6mm_pitchx210mm_pitchy75mm",
  )
  expect(parsed.fn).toBe("cartridgemount")
  if (parsed.fn !== "cartridgemount") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(cartridgeMountModelPropsSchema.parse({})).toBeDefined()
})

test("cartridgemount rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("cartridgemount_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("cartridgemount_seatd50mm_frontbore52mm"),
  ).toThrow()
})

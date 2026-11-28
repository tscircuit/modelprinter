import { expect, test } from "bun:test"
import {
  dieHolderBlockModelPropsSchema,
  getDieHolderBlockDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("dieholderblock resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "dieholderblock_w60mm_h50mm_l80mm_seat25mm_seatdepth10mm_backbore12mm_retainers3_retainerm4_keyw4mm_keyd2mm_mounts4_hole6.6mm_pitchx60mm_pitchy40mm",
  )
  expect(parsed).toEqual({
    fn: "dieholderblock",
    width: 60,
    height: 50,
    length: 80,
    dieSeatDiameter: 25,
    dieSeatDepth: 10,
    backBoreDiameter: 12,
    retainers: 3,
    retainerThread: 4,
    driveKeyWidth: 4,
    driveKeyDepth: 2,
    mounts: 4,
    mountHoleDiameter: 6.6,
    mountPitchX: 60,
    mountPitchY: 40,
  })
  expect(getDieHolderBlockDimensions().dieSeatThrustAnnulus).toBeCloseTo(6.5, 6)
})

test("dieholderblock supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "dieholderblock_w75mm_h60mm_l100mm_seat38mm_seatdepth14mm_backbore18mm_retainers3_retainerm5_keyw5mm_keyd2.5mm_mounts4_hole8.5mm_pitchx80mm_pitchy52mm",
  )
  expect(parsed.fn).toBe("dieholderblock")
  if (parsed.fn !== "dieholderblock") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(dieHolderBlockModelPropsSchema.parse({})).toBeDefined()
})

test("dieholderblock rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("dieholderblock_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("dieholderblock_seat25mm_backbore26mm"),
  ).toThrow()
})

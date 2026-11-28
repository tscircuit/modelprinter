import { expect, test } from "bun:test"
import {
  getWorkholdingPalletDimensions,
  modelDefinitionSchema,
  parseModelString,
  workholdingPalletModelPropsSchema,
} from "../src"

test("workholdingpallet resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "workholdingpallet_l200mm_w150mm_t25mm_keys2_keyw10mm_keyh5mm_keyl150mm_keypitch100mm_seats4_seatd20mm_seatdepth15mm_pitchx150mm_pitchy100mm",
  )
  expect(parsed).toEqual({
    fn: "workholdingpallet",
    length: 200,
    width: 150,
    thickness: 25,
    keys: 2,
    keyWidth: 10,
    keyHeight: 5,
    keyLength: 150,
    keyPitch: 100,
    seats: 4,
    seatDiameter: 20,
    seatDepth: 15,
    pitchX: 150,
    pitchY: 100,
  })
  expect(getWorkholdingPalletDimensions().remainingTopWeb).toBeCloseTo(10, 6)
})

test("workholdingpallet supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "workholdingpallet_l250mm_w200mm_pitchx200mm_pitchy150mm",
  )
  expect(parsed.fn).toBe("workholdingpallet")
  if (parsed.fn !== "workholdingpallet") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(workholdingPalletModelPropsSchema.parse({})).toBeDefined()
})

test("workholdingpallet rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("workholdingpallet_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("workholdingpallet_t20mm_seatdepth22mm"),
  ).toThrow()
})

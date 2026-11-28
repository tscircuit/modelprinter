import { expect, test } from "bun:test"
import {
  getViseQuickChangeReceiverDimensions,
  modelDefinitionSchema,
  parseModelString,
  viseQuickChangeReceiverModelPropsSchema,
} from "../src"

test("visequickchangereceiver resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "visequickchangereceiver_l160mm_w100mm_h30mm_dovetailhead60mm_dovetailneck46.144mm_dovetailh12mm_angle60deg_lockwedge12deg_lockm8_mounts4_hole9mm_pitchx130mm_pitchy70mm",
  )
  expect(parsed).toEqual({
    fn: "visequickchangereceiver",
    length: 160,
    width: 100,
    height: 30,
    dovetailHeadWidth: 60,
    dovetailNeckWidth: 46.144,
    dovetailDepth: 12,
    dovetailAngle: 60,
    lockWedgeAngle: 12,
    lockThreadDiameter: 8,
    mounts: 4,
    holeDiameter: 9,
    pitchX: 130,
    pitchY: 70,
  })
  expect(getViseQuickChangeReceiverDimensions().pocketFloorWeb).toBeCloseTo(
    18,
    6,
  )
})

test("visequickchangereceiver supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "visequickchangereceiver_l200mm_w125mm_h36mm_dovetailhead75mm_pitchx165mm_pitchy90mm",
  )
  expect(parsed.fn).toBe("visequickchangereceiver")
  if (parsed.fn !== "visequickchangereceiver") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(viseQuickChangeReceiverModelPropsSchema.parse({})).toBeDefined()
})

test("visequickchangereceiver rejects parenthesized selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("visequickchangereceiver_spec(legacy)"),
  ).toThrow()
  expect(() =>
    parseModelString(
      "visequickchangereceiver_dovetailhead60mm_dovetailneck65mm",
    ),
  ).toThrow()
})

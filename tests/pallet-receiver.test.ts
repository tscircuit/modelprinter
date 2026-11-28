import { expect, test } from "bun:test"
import {
  getPalletReceiverDimensions,
  modelDefinitionSchema,
  palletReceiverModelPropsSchema,
  parseModelString,
} from "../src"

test("palletreceiver resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "palletreceiver_l200mm_w150mm_h40mm_rails2_railw20mm_railh10mm_railpitch100mm_keyslotw10.1mm_keyslotd5.1mm_sockets4_socketd20mm_socketdepth15mm_pitchx150mm_pitchy100mm_mounts4_hole9mm_mountpitchx180mm_mountpitchy130mm",
  )
  expect(parsed).toEqual({
    fn: "palletreceiver",
    length: 200,
    width: 150,
    height: 40,
    rails: 2,
    railWidth: 20,
    railHeight: 10,
    railPitch: 100,
    keySlotWidth: 10.1,
    keySlotDepth: 5.1,
    sockets: 4,
    socketDiameter: 20,
    socketDepth: 15,
    pitchX: 150,
    pitchY: 100,
    mounts: 4,
    holeDiameter: 9,
    mountPitchX: 180,
    mountPitchY: 130,
  })
  expect(getPalletReceiverDimensions().baseBodyHeight).toBeCloseTo(30, 6)
})

test("palletreceiver supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "palletreceiver_l250mm_w200mm_mountpitchx225mm_mountpitchy175mm",
  )
  expect(parsed.fn).toBe("palletreceiver")
  if (parsed.fn !== "palletreceiver") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(palletReceiverModelPropsSchema.parse({})).toBeDefined()
})

test("palletreceiver rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("palletreceiver_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("palletreceiver_l200mm_mountpitchx198mm_hole9mm"),
  ).toThrow()
})

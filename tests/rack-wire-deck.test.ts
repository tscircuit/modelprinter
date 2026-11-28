import { expect, test } from "bun:test"
import {
  getRackWireDeckDimensions,
  modelDefinitionSchema,
  parseModelString,
  rackWireDeckModelPropsSchema,
} from "../src"

test("rackwiredeck resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rackwiredeck_w1200mm_d900mm_wire4mm_pitchx50mm_pitchy50mm_drop50mm_channels3_channelw40mm_channelh20mm_channelt2mm_channelpitch400mm",
  )
  expect(parsed).toEqual({
    fn: "rackwiredeck",
    width: 1200,
    depth: 900,
    wireDiameter: 4,
    pitchX: 50,
    pitchY: 50,
    waterfallDrop: 50,
    channels: 3,
    channelWidth: 40,
    channelHeight: 20,
    channelThickness: 2,
    channelPitch: 400,
  })
  expect(getRackWireDeckDimensions().outerChannelSpan).toBeCloseTo(800, 6)
})

test("rackwiredeck supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rackwiredeck_w1350mm_d1000mm_wire5mm_channels4_channelpitch380mm",
  )
  expect(parsed.fn).toBe("rackwiredeck")
  if (parsed.fn !== "rackwiredeck") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rackWireDeckModelPropsSchema.parse({})).toBeDefined()
})

test("rackwiredeck rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rackwiredeck_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("rackwiredeck_w1200mm_channels4_channelpitch450mm"),
  ).toThrow()
})

import { expect, test } from "bun:test"
import {
  getPalletSupportChannelDimensions,
  modelDefinitionSchema,
  palletSupportChannelModelPropsSchema,
  parseModelString,
} from "../src"

test("palletsupportchannel resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "palletsupportchannel_l900mm_w80mm_h40mm_t3mm_saddlew50mm_saddled20mm_saddlel60mm_holes2_hole9mm_end25mm",
  )
  expect(parsed).toEqual({
    fn: "palletsupportchannel",
    length: 900,
    width: 80,
    height: 40,
    thickness: 3,
    saddleWidth: 50,
    saddleDepth: 20,
    saddleLength: 60,
    holes: 2,
    holeDiameter: 9,
    endHoleOffset: 25,
  })
  expect(getPalletSupportChannelDimensions().clearBetweenSaddles).toBeCloseTo(
    780,
    6,
  )
})

test("palletsupportchannel supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "palletsupportchannel_l1050mm_w90mm_h45mm_saddlel70mm",
  )
  expect(parsed.fn).toBe("palletsupportchannel")
  if (parsed.fn !== "palletsupportchannel") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(palletSupportChannelModelPropsSchema.parse({})).toBeDefined()
})

test("palletsupportchannel rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("palletsupportchannel_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("palletsupportchannel_l900mm_saddlel460mm"),
  ).toThrow()
})

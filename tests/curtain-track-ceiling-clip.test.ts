import { expect, test } from "bun:test"
import {
  curtainTrackCeilingClipModelPropsSchema,
  getCurtainTrackCeilingClipDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("curtaintrackceilingclip resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "curtaintrackceilingclip_trackw35mm_trackh30mm_clipw50mm_clipl30mm_t2mm_returnlip5mm_tabh15mm_hole8.5mm",
  )
  expect(parsed).toEqual({
    fn: "curtaintrackceilingclip",
    trackWidth: 35,
    trackHeight: 30,
    clipWidth: 50,
    clipLength: 30,
    thickness: 2,
    returnLipWidth: 5,
    tabHeight: 15,
    holeDiameter: 8.5,
  })
  expect(getCurtainTrackCeilingClipDimensions().lowerThroatOpening).toBeCloseTo(
    25,
    6,
  )
})

test("curtaintrackceilingclip supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "curtaintrackceilingclip_trackw42mm_clipw58mm_clipl40mm_hole10.5mm",
  )
  expect(parsed.fn).toBe("curtaintrackceilingclip")
  if (parsed.fn !== "curtaintrackceilingclip") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(curtainTrackCeilingClipModelPropsSchema.parse({})).toBeDefined()
})

test("curtaintrackceilingclip rejects parenthesized selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("curtaintrackceilingclip_spec(legacy)"),
  ).toThrow()
  expect(() =>
    parseModelString("curtaintrackceilingclip_trackw35mm_returnlip18mm"),
  ).toThrow()
})

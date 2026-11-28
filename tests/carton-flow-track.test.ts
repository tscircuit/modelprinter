import { expect, test } from "bun:test"
import {
  cartonFlowTrackModelPropsSchema,
  getCartonFlowTrackDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("cartonflowtrack resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "cartonflowtrack_l1200mm_w50mm_h35mm_wall2mm_rollerd28mm_rollerw40mm_axle6mm_pitch40mm_rollers30_endtabs2_tabw20mm_hole6.6mm",
  )
  expect(parsed).toEqual({
    fn: "cartonflowtrack",
    length: 1200,
    width: 50,
    height: 35,
    wallThickness: 2,
    rollerDiameter: 28,
    rollerWidth: 40,
    axleDiameter: 6,
    rollerPitch: 40,
    rollers: 30,
    endTabs: 2,
    tabWidth: 20,
    holeDiameter: 6.6,
  })
  expect(getCartonFlowTrackDimensions().innerChannelClearWidth).toBeCloseTo(
    46,
    6,
  )
})

test("cartonflowtrack supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "cartonflowtrack_l1600mm_w56mm_rollerw46mm_rollers38_pitch40mm",
  )
  expect(parsed.fn).toBe("cartonflowtrack")
  if (parsed.fn !== "cartonflowtrack") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(cartonFlowTrackModelPropsSchema.parse({})).toBeDefined()
})

test("cartonflowtrack rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("cartonflowtrack_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("cartonflowtrack_w50mm_wall2mm_rollerw48mm"),
  ).toThrow()
})

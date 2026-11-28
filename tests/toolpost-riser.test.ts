import { expect, test } from "bun:test"
import {
  getToolpostRiserDimensions,
  modelDefinitionSchema,
  parseModelString,
  toolpostRiserModelPropsSchema,
} from "../src"

test("toolpostriser resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "toolpostriser_w80mm_l80mm_h50mm_topregister40mm_registerh5mm_dovetailw40mm_dovetailh10mm_angle60deg_baseslotw12mm_baseslotl60mm",
  )
  expect(parsed).toEqual({
    fn: "toolpostriser",
    width: 80,
    length: 80,
    height: 50,
    topRegisterDiameter: 40,
    registerHeight: 5,
    dovetailWidth: 40,
    dovetailHeight: 10,
    dovetailAngle: 60,
    baseSlotWidth: 12,
    baseSlotLength: 60,
  })
  expect(getToolpostRiserDimensions().totalBossCrownHeight).toBeCloseTo(55, 6)
})

test("toolpostriser supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "toolpostriser_w100mm_l100mm_h65mm_topregister50mm_baseslotl75mm",
  )
  expect(parsed.fn).toBe("toolpostriser")
  if (parsed.fn !== "toolpostriser") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(toolpostRiserModelPropsSchema.parse({})).toBeDefined()
})

test("toolpostriser rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("toolpostriser_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("toolpostriser_w80mm_topregister85mm"),
  ).toThrow()
})

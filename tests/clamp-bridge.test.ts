import { expect, test } from "bun:test"
import {
  clampBridgeModelPropsSchema,
  getClampBridgeDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("clampbridge resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "clampbridge_span100mm_w25mm_h30mm_webt10mm_footl20mm_footh10mm_bore10mm_borepos50mm",
  )
  expect(parsed).toEqual({
    fn: "clampbridge",
    span: 100,
    width: 25,
    height: 30,
    webThickness: 10,
    footLength: 20,
    footHeight: 10,
    boreDiameter: 10,
    borePosition: 50,
  })
  expect(getClampBridgeDimensions().archClearanceSpan).toBeCloseTo(60, 6)
})

test("clampbridge supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "clampbridge_span130mm_w30mm_h36mm_borepos65mm",
  )
  expect(parsed.fn).toBe("clampbridge")
  if (parsed.fn !== "clampbridge") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(clampBridgeModelPropsSchema.parse({})).toBeDefined()
})

test("clampbridge rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("clampbridge_spec(legacy)")).toThrow()
  expect(() => parseModelString("clampbridge_span100mm_footl55mm")).toThrow()
})

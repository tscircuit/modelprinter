import { expect, test } from "bun:test"
import {
  getPcbConnectorBraceDimensions,
  modelDefinitionSchema,
  parseModelString,
  pcbConnectorBraceModelPropsSchema,
} from "../src"

test("pcbconnectorbrace resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pcbconnectorbrace_w25mm_d18mm_h12mm_t3mm_saddleod12mm_holes2_hole3mm_hp15mm",
  )
  expect(parsed).toEqual({
    fn: "pcbconnectorbrace",
    width: 25,
    depth: 18,
    height: 12,
    wallThickness: 3,
    saddleDiameter: 12,
    holes: 2,
    mountHoleDiameter: 3,
    holePitch: 15,
  })
  expect(getPcbConnectorBraceDimensions().sideWingMargin).toBeCloseTo(6.5, 6)
})

test("pcbconnectorbrace supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pcbconnectorbrace_w30mm_d22mm_h15mm_t3.5mm_saddleod14mm_holes2_hole3.2mm_hp18mm",
  )
  expect(parsed.fn).toBe("pcbconnectorbrace")
  if (parsed.fn !== "pcbconnectorbrace") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pcbConnectorBraceModelPropsSchema.parse({})).toBeDefined()
})

test("pcbconnectorbrace rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("pcbconnectorbrace_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("pcbconnectorbrace_w25mm_hp24mm_hole3mm"),
  ).toThrow()
})

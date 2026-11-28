import { expect, test } from "bun:test"
import {
  coaxConnectorModelPropsSchema,
  getCoaxConnectorDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("coaxconnector resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "coaxconnector_barrelod6.35mm_l20mm_hex8mm_hexh4mm_taild2mm_taill4mm_panelmount_soldercup",
  )
  expect(parsed).toEqual({
    fn: "coaxconnector",
    barrelOuterDiameter: 6.35,
    overallLength: 20,
    hexAcrossFlats: 8,
    hexHeight: 4,
    solderTailDiameter: 2,
    solderTailLength: 4,
    panelMount: true,
    solderCup: true,
  })
  expect(getCoaxConnectorDimensions().frontBarrelLength).toBeCloseTo(12, 6)
})

test("coaxconnector supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "coaxconnector_barrelod6.35mm_l24mm_hex9mm_hexh5mm_taild2.4mm_taill5mm",
  )
  expect(parsed.fn).toBe("coaxconnector")
  if (parsed.fn !== "coaxconnector") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(coaxConnectorModelPropsSchema.parse({})).toBeDefined()
})

test("coaxconnector rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("coaxconnector_spec(legacy)")).toThrow()
  expect(() => parseModelString("coaxconnector_barrelod8.5mm_hex8mm")).toThrow()
})

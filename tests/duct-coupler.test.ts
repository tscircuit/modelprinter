import { expect, test } from "bun:test"
import {
  ductCouplerModelPropsSchema,
  getDuctCouplerDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("ductcoupler resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ductcoupler_od148mm_l100mm_wall1mm_stopdepth2mm_stopw5mm_stopz50mm",
  )
  expect(parsed).toEqual({
    fn: "ductcoupler",
    outerDiameter: 148,
    length: 100,
    wallThickness: 1,
    stopBeadDepth: 2,
    stopBeadWidth: 5,
    stopBeadZ: 50,
  })
  expect(getDuctCouplerDimensions().insertionDepthBottom).toBeCloseTo(47.5, 6)
})

test("ductcoupler supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString("ductcoupler_od198mm_l140mm_stopz70mm")
  expect(parsed.fn).toBe("ductcoupler")
  if (parsed.fn !== "ductcoupler") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(ductCouplerModelPropsSchema.parse({})).toBeDefined()
})

test("ductcoupler rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("ductcoupler_spec(legacy)")).toThrow()
  expect(() => parseModelString("ductcoupler_l100mm_stopz98mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  ceilingAnchorModelPropsSchema,
  getCeilingAnchorDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("ceilinganchor resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ceilinganchor_shankd6mm_l40mm_eyeid8mm_eyewire3mm_clipod7mm_clipl10mm_coneod7mm_conel6mm_unset",
  )
  expect(parsed).toEqual({
    fn: "ceilinganchor",
    shankDiameter: 6,
    shankLength: 40,
    eyeInnerDiameter: 8,
    eyeWireDiameter: 3,
    clipOuterDiameter: 7,
    clipLength: 10,
    coneOuterDiameter: 7,
    coneLength: 6,
    unset: true,
  })
  expect(getCeilingAnchorDimensions().eyeOuterDiameter).toBeCloseTo(14, 6)
})

test("ceilinganchor supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ceilinganchor_shankd8mm_l55mm_eyeid10mm_eyewire4mm_clipod9.5mm_clipl12mm_coneod9.5mm_conel8mm",
  )
  expect(parsed.fn).toBe("ceilinganchor")
  if (parsed.fn !== "ceilinganchor") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(ceilingAnchorModelPropsSchema.parse({})).toBeDefined()
})

test("ceilinganchor rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("ceilinganchor_spec(legacy)")).toThrow()
  expect(() => parseModelString("ceilinganchor_shankd8mm_clipod7mm")).toThrow()
})

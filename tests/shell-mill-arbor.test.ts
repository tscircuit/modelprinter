import { expect, test } from "bun:test"
import {
  getShellMillArborDimensions,
  modelDefinitionSchema,
  parseModelString,
  shellMillArborModelPropsSchema,
} from "../src"

test("shellmillarbor resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "shellmillarbor_shank20mm_shankl40mm_l100mm_pilot22mm_pilotl15mm_flange40mm_flanget10mm_keys2_keyw6mm_keyh4mm_keyl10mm_m10",
  )
  expect(parsed).toEqual({
    fn: "shellmillarbor",
    shankDiameter: 20,
    shankLength: 40,
    length: 100,
    pilotDiameter: 22,
    pilotLength: 15,
    flangeDiameter: 40,
    flangeThickness: 10,
    keys: 2,
    keyWidth: 6,
    keyHeight: 4,
    keyLength: 10,
    retainingThreadDiameter: 10,
  })
  expect(getShellMillArborDimensions().shoulderAnnularWidth).toBeCloseTo(9, 6)
})

test("shellmillarbor supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "shellmillarbor_shank25mm_pilot27mm_flange50mm_l120mm_m12",
  )
  expect(parsed.fn).toBe("shellmillarbor")
  if (parsed.fn !== "shellmillarbor") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(shellMillArborModelPropsSchema.parse({})).toBeDefined()
})

test("shellmillarbor rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("shellmillarbor_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("shellmillarbor_pilot45mm_flange40mm"),
  ).toThrow()
})

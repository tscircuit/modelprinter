import { expect, test } from "bun:test"
import {
  getSolidRivetDimensions,
  modelDefinitionSchema,
  parseModelString,
  solidRivetModelPropsSchema,
} from "../src"

test("solidrivet resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "solidrivet_spec(custom)_d3mm_l10mm_head(round)_headod5.5mm_headh2.2mm_tail(flat)_state(unset)",
  )
  expect(parsed).toEqual({
    fn: "solidrivet",
    spec: "custom",
    shankDiameter: 3,
    shankLength: 10,
    headStyle: "round",
    headOuterDiameter: 5.5,
    headHeight: 2.2,
    tailStyle: "flat",
    installedState: "unset",
  })
  expect(getSolidRivetDimensions().headBearingShoulderWidth).toBeCloseTo(
    1.25,
    6,
  )
})

test("solidrivet supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "solidrivet_spec(custom)_d4mm_l14mm_head(flat)_headod7mm_headh2.8mm_tail(chamfered)_state(unset)",
  )
  expect(parsed.fn).toBe("solidrivet")
  if (parsed.fn !== "solidrivet") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(solidRivetModelPropsSchema.parse({})).toBeDefined()
})

test("solidrivet rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("solidrivet_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("solidrivet_d5mm_headod4.5mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  blindRivetModelPropsSchema,
  getBlindRivetDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("blindrivet resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "blindrivet_spec(custom)_d3.2mm_l10mm_head(flat)_headod6.4mm_headh1mm_mandreld1.8mm_mandrelexposedl20mm_mandrelheadod3.8mm_end(open)_state(unset)",
  )
  expect(parsed).toEqual({
    fn: "blindrivet",
    spec: "custom",
    shankDiameter: 3.2,
    sleeveLength: 10,
    headStyle: "flat",
    headOuterDiameter: 6.4,
    headHeight: 1,
    mandrelStemDiameter: 1.8,
    mandrelExposedLength: 20,
    mandrelHeadOuterDiameter: 3.8,
    endStyle: "open",
    installedState: "unset",
  })
  expect(getBlindRivetDimensions().sleeveRadialWall).toBeCloseTo(0.7, 6)
})

test("blindrivet supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "blindrivet_spec(custom)_d4mm_l12mm_head(dome)_headod8mm_headh1.3mm_mandreld2.2mm_mandrelexposedl24mm_mandrelheadod4.4mm_end(closed)_state(unset)",
  )
  expect(parsed.fn).toBe("blindrivet")
  if (parsed.fn !== "blindrivet") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(blindRivetModelPropsSchema.parse({})).toBeDefined()
})

test("blindrivet rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("blindrivet_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("blindrivet_d3.2mm_headod3mm")).toThrow()
})

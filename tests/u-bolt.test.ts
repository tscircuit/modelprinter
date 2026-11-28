import { expect, test } from "bun:test"
import {
  getUBoltDimensions,
  modelDefinitionSchema,
  parseModelString,
  uBoltModelPropsSchema,
} from "../src"

test("ubolt resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ubolt_spec(custom)_m6_w30mm_h50mm_bendr15mm_threadl20mm_ends(equal)_bend(semicircle)",
  )
  expect(parsed).toEqual({
    fn: "ubolt",
    spec: "custom",
    rodThreadDiameter: 6,
    legCenterSpan: 30,
    overallHeight: 50,
    crownBendRadius: 15,
    threadedLegLength: 20,
    legEndSymmetry: "equal",
    crownProfile: "semicircle",
  })
  expect(getUBoltDimensions().insidePipeClearance).toBeCloseTo(24, 6)
})

test("ubolt supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ubolt_spec(custom)_m8_w42mm_h68mm_bendr21mm_threadl28mm_ends(equal)_bend(semicircle)",
  )
  expect(parsed.fn).toBe("ubolt")
  if (parsed.fn !== "ubolt") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(uBoltModelPropsSchema.parse({})).toBeDefined()
})

test("ubolt rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("ubolt_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("ubolt_m6_w10mm_bendr15mm")).toThrow()
})

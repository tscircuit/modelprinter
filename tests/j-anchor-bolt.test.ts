import { expect, test } from "bun:test"
import {
  getJAnchorBoltDimensions,
  jAnchorBoltModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("janchorbolt resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "janchorbolt_rodd10mm_l150mm_threadl40mm_hookr20mm_hookangle180deg_flattip",
  )
  expect(parsed).toEqual({
    fn: "janchorbolt",
    rodDiameter: 10,
    straightLength: 150,
    threadLength: 40,
    hookCenterRadius: 20,
    hookAngle: 180,
    flatTip: true,
  })
  expect(getJAnchorBoltDimensions().outerHookWidth).toBeCloseTo(50, 6)
})

test("janchorbolt supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "janchorbolt_rodd12mm_l200mm_threadl50mm_hookr25mm_hookangle180deg",
  )
  expect(parsed.fn).toBe("janchorbolt")
  if (parsed.fn !== "janchorbolt") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(jAnchorBoltModelPropsSchema.parse({})).toBeDefined()
})

test("janchorbolt rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("janchorbolt_spec(legacy)")).toThrow()
  expect(() => parseModelString("janchorbolt_rodd10mm_hookr4mm")).toThrow()
})

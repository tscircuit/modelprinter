import { expect, test } from "bun:test"
import {
  getToolholderPullStudDimensions,
  modelDefinitionSchema,
  parseModelString,
  toolholderPullStudModelPropsSchema,
} from "../src"

test("toolholderpullstud resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "toolholderpullstud_m12_threadl18mm_l45mm_headd18mm_headh6mm_headangle45deg_neckd10mm_neckl8mm_shoulder16mm",
  )
  expect(parsed).toEqual({
    fn: "toolholderpullstud",
    threadDiameter: 12,
    threadLength: 18,
    length: 45,
    headDiameter: 18,
    headHeight: 6,
    headAngle: 45,
    neckDiameter: 10,
    neckLength: 8,
    shoulderDiameter: 16,
  })
  expect(getToolholderPullStudDimensions().projectingLength).toBeCloseTo(27, 6)
})

test("toolholderpullstud supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "toolholderpullstud_m16_threadl24mm_l58mm_headd23mm_neckd14mm_shoulder22mm",
  )
  expect(parsed.fn).toBe("toolholderpullstud")
  if (parsed.fn !== "toolholderpullstud") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(toolholderPullStudModelPropsSchema.parse({})).toBeDefined()
})

test("toolholderpullstud rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("toolholderpullstud_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("toolholderpullstud_headd14mm_neckd18mm"),
  ).toThrow()
})

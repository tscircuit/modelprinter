import { expect, test } from "bun:test"
import {
  carriageBoltModelPropsSchema,
  getCarriageBoltDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("carriagebolt resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "carriagebolt_spec(custom)_m6_l30mm_threadl18mm_head(round)_headod16mm_headh3mm_neck(square)_neckw6mm_neckl4mm_tip(chamfer)",
  )
  expect(parsed).toEqual({
    fn: "carriagebolt",
    spec: "custom",
    threadDiameter: 6,
    overallShankLength: 30,
    threadLength: 18,
    headStyle: "round",
    headOuterDiameter: 16,
    headHeight: 3,
    neckProfile: "square",
    neckAcrossFlats: 6,
    neckLength: 4,
    tipStyle: "chamfer",
  })
  expect(getCarriageBoltDimensions().unthreadedGripLength).toBeCloseTo(8, 6)
})

test("carriagebolt supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "carriagebolt_spec(custom)_m8_l40mm_threadl22mm_head(round)_headod20mm_headh4mm_neck(square)_neckw8mm_neckl5mm_tip(chamfer)",
  )
  expect(parsed.fn).toBe("carriagebolt")
  if (parsed.fn !== "carriagebolt") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(carriageBoltModelPropsSchema.parse({})).toBeDefined()
})

test("carriagebolt rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("carriagebolt_unknownselector(bad)")).toThrow()
  expect(() =>
    parseModelString("carriagebolt_l20mm_threadl18mm_neckl5mm"),
  ).toThrow()
})

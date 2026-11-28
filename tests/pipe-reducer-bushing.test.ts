import { expect, test } from "bun:test"
import {
  getPipeReducerBushingDimensions,
  modelDefinitionSchema,
  parseModelString,
  pipeReducerBushingModelPropsSchema,
} from "../src"

test("pipereducerbushing resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pipereducerbushing_outernpt0.5in_innernpt0.25in_outerend(male)_innerend(female)_profile(hex)_hexaf22mm_h18mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "pipereducerbushing",
    outerNominalPipeSize: 12.7,
    innerNominalPipeSize: 6.35,
    outerEndGender: "male",
    innerEndGender: "female",
    bodyProfile: "hex",
    hexAcrossFlats: 22,
    overallHeight: 18,
    threadStandard: "asmeb1.20.1",
  })
  expect(getPipeReducerBushingDimensions().radialNominalStep).toBeCloseTo(
    3.175,
    6,
  )
})

test("pipereducerbushing supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pipereducerbushing_outernpt0.75in_innernpt0.375in_outerend(male)_innerend(female)_profile(hex)_hexaf27mm_h22mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("pipereducerbushing")
  if (parsed.fn !== "pipereducerbushing") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pipeReducerBushingModelPropsSchema.parse({})).toBeDefined()
})

test("pipereducerbushing rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("pipereducerbushing_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("pipereducerbushing_outernpt0.25in_innernpt0.5in"),
  ).toThrow()
})

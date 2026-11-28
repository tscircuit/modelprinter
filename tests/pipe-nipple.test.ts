import { expect, test } from "bun:test"
import {
  getPipeNippleDimensions,
  modelDefinitionSchema,
  parseModelString,
  pipeNippleModelPropsSchema,
} from "../src"

test("pipenipple resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pipenipple_npt0.25in_l40mm_ends(male,male)_bodyod13.7mm_id9.2mm_profile(straight)_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "pipenipple",
    nominalPipeSize: 6.35,
    overallLength: 40,
    ends: ["male", "male"],
    outerDiameter: 13.7,
    innerDiameter: 9.2,
    barrelProfile: "straight",
    threadStandard: "asmeb1.20.1",
  })
  expect(getPipeNippleDimensions().pipeScheduleWallThickness).toBeCloseTo(
    2.25,
    6,
  )
})

test("pipenipple supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pipenipple_npt0.5in_l55mm_ends(male,male)_bodyod21.3mm_id15.8mm_profile(straight)_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("pipenipple")
  if (parsed.fn !== "pipenipple") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pipeNippleModelPropsSchema.parse({})).toBeDefined()
})

test("pipenipple rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("pipenipple_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("pipenipple_bodyod13.7mm_id14mm")).toThrow()
})

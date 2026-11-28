import { expect, test } from "bun:test"
import {
  getThreadedPipeCouplingDimensions,
  modelDefinitionSchema,
  parseModelString,
  threadedPipeCouplingModelPropsSchema,
} from "../src"

test("threadedpipecoupling resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "threadedpipecoupling_npt0.25in_l30mm_ends(female,female)_profile(round)_od20mm_bore10mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "threadedpipecoupling",
    nominalPipeSize: 6.35,
    overallLength: 30,
    ends: ["female", "female"],
    exteriorProfile: "round",
    outerDiameter: 20,
    boreDiameter: 10,
    threadStandard: "asmeb1.20.1",
  })
  expect(getThreadedPipeCouplingDimensions().sleeveWallThickness).toBeCloseTo(
    5,
    6,
  )
})

test("threadedpipecoupling supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "threadedpipecoupling_npt0.5in_l42mm_ends(female,female)_profile(hex)_od28mm_bore15mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("threadedpipecoupling")
  if (parsed.fn !== "threadedpipecoupling") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(threadedPipeCouplingModelPropsSchema.parse({})).toBeDefined()
})

test("threadedpipecoupling rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("threadedpipecoupling_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("threadedpipecoupling_od18mm_bore18mm"),
  ).toThrow()
})

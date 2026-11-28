import { expect, test } from "bun:test"
import {
  getThreadedPipeUnionDimensions,
  modelDefinitionSchema,
  parseModelString,
  threadedPipeUnionModelPropsSchema,
} from "../src"

test("threadedpipeunion resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "threadedpipeunion_npt0.25in_l45mm_ends(female,female)_profile(hexnut)_nutaf22mm_nutl15mm_bodyod18mm_bore10mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "threadedpipeunion",
    nominalPipeSize: 6.35,
    overallLength: 45,
    ends: ["female", "female"],
    couplingProfile: "hexnut",
    unionNutAcrossFlats: 22,
    unionNutLength: 15,
    tailpieceOuterDiameter: 18,
    flowBoreDiameter: 10,
    threadStandard: "asmeb1.20.1",
  })
  expect(getThreadedPipeUnionDimensions().exposedTailpieceSpan).toBeCloseTo(
    30,
    6,
  )
})

test("threadedpipeunion supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "threadedpipeunion_npt0.5in_l56mm_ends(female,female)_profile(hexnut)_nutaf30mm_nutl19mm_bodyod25mm_bore14mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("threadedpipeunion")
  if (parsed.fn !== "threadedpipeunion") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(threadedPipeUnionModelPropsSchema.parse({})).toBeDefined()
})

test("threadedpipeunion rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("threadedpipeunion_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("threadedpipeunion_nutaf16mm_bodyod18mm"),
  ).toThrow()
})

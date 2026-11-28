import { expect, test } from "bun:test"
import {
  getThreadedPipeTeeDimensions,
  modelDefinitionSchema,
  parseModelString,
  threadedPipeTeeModelPropsSchema,
} from "../src"

test("threadedpipetee resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "threadedpipetee_npt0.25in_span45mm_ends(female,female,female)_branchangle90deg_bodyod18mm_bore10mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "threadedpipetee",
    nominalPipeSize: 6.35,
    runSpan: 45,
    ends: ["female", "female", "female"],
    branchAngle: 90,
    bodyOuterDiameter: 18,
    flowBoreDiameter: 10,
    threadStandard: "asmeb1.20.1",
  })
  expect(getThreadedPipeTeeDimensions().teeWallThickness).toBeCloseTo(4, 6)
})

test("threadedpipetee supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "threadedpipetee_npt0.5in_span60mm_ends(female,female,female)_branchangle90deg_bodyod26mm_bore14mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("threadedpipetee")
  if (parsed.fn !== "threadedpipetee") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(threadedPipeTeeModelPropsSchema.parse({})).toBeDefined()
})

test("threadedpipetee rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("threadedpipetee_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("threadedpipetee_bodyod18mm_bore17mm"),
  ).toThrow()
})

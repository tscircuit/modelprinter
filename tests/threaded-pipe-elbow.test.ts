import { expect, test } from "bun:test"
import {
  getThreadedPipeElbowDimensions,
  modelDefinitionSchema,
  parseModelString,
  threadedPipeElbowModelPropsSchema,
} from "../src"

test("threadedpipeelbow resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "threadedpipeelbow_npt0.25in_angle90deg_ends(female,female)_bodyod18mm_center20mm_bore10mm_profile(round)_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "threadedpipeelbow",
    nominalPipeSize: 6.35,
    bendAngle: 90,
    ends: ["female", "female"],
    bodyOuterDiameter: 18,
    centerToEndLength: 20,
    flowBoreDiameter: 10,
    exteriorProfile: "round",
    threadStandard: "asmeb1.20.1",
  })
  expect(getThreadedPipeElbowDimensions().elbowWallThickness).toBeCloseTo(4, 6)
})

test("threadedpipeelbow supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "threadedpipeelbow_npt0.5in_angle90deg_ends(female,female)_bodyod26mm_center28mm_bore14mm_profile(round)_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("threadedpipeelbow")
  if (parsed.fn !== "threadedpipeelbow") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(threadedPipeElbowModelPropsSchema.parse({})).toBeDefined()
})

test("threadedpipeelbow rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("threadedpipeelbow_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("threadedpipeelbow_bodyod16mm_bore16mm"),
  ).toThrow()
})

import { expect, test } from "bun:test"
import {
  getThreadedPipePlugDimensions,
  modelDefinitionSchema,
  parseModelString,
  threadedPipePlugModelPropsSchema,
} from "../src"

test("threadedpipeplug resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "threadedpipeplug_npt0.25in_h18mm_end(male)_profile(hexhead)_hexaf17mm_headh6mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "threadedpipeplug",
    nominalPipeSize: 6.35,
    overallHeight: 18,
    endGender: "male",
    headProfile: "hexhead",
    hexAcrossFlats: 17,
    headHeight: 6,
    threadStandard: "asmeb1.20.1",
  })
  expect(getThreadedPipePlugDimensions().threadedShankLength).toBeCloseTo(12, 6)
})

test("threadedpipeplug supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "threadedpipeplug_npt0.5in_h24mm_end(male)_profile(hexhead)_hexaf22mm_headh8mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("threadedpipeplug")
  if (parsed.fn !== "threadedpipeplug") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(threadedPipePlugModelPropsSchema.parse({})).toBeDefined()
})

test("threadedpipeplug rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("threadedpipeplug_unknownselector(bad)"),
  ).toThrow()
  expect(() => parseModelString("threadedpipeplug_h12mm_headh12mm")).toThrow()
})

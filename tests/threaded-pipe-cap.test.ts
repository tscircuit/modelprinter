import { expect, test } from "bun:test"
import {
  getThreadedPipeCapDimensions,
  modelDefinitionSchema,
  parseModelString,
  threadedPipeCapModelPropsSchema,
} from "../src"

test("threadedpipecap resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "threadedpipecap_npt0.25in_h18mm_end(female)_profile(hex)_hexaf17mm_closedt4mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "threadedpipecap",
    nominalPipeSize: 6.35,
    overallHeight: 18,
    endGender: "female",
    bodyProfile: "hex",
    hexAcrossFlats: 17,
    closedEndThickness: 4,
    threadStandard: "asmeb1.20.1",
  })
  expect(getThreadedPipeCapDimensions().internalSocketDepth).toBeCloseTo(14, 6)
})

test("threadedpipecap supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "threadedpipecap_npt0.5in_h24mm_end(female)_profile(hex)_hexaf24mm_closedt5mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("threadedpipecap")
  if (parsed.fn !== "threadedpipecap") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(threadedPipeCapModelPropsSchema.parse({})).toBeDefined()
})

test("threadedpipecap rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("threadedpipecap_unknownselector(bad)"),
  ).toThrow()
  expect(() => parseModelString("threadedpipecap_h10mm_closedt10mm")).toThrow()
})

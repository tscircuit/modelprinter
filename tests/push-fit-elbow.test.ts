import { expect, test } from "bun:test"
import {
  getPushFitElbowDimensions,
  modelDefinitionSchema,
  parseModelString,
  pushFitElbowModelPropsSchema,
} from "../src"

test("pushfitelbow resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pushfitelbow_tubeod6mm_npt0.125in_r15mm_ends(collet,male)_collet(sleeved)_angle90deg_releaseod10mm_bodyod12mm_hexaf12mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "pushfitelbow",
    tubeOuterDiameter: 6,
    nominalPipeSize: 3.175,
    legReachRadius: 15,
    ends: ["collet", "male"],
    colletStyle: "sleeved",
    elbowAngle: 90,
    releaseRingOuterDiameter: 10,
    bodyOuterDiameter: 12,
    hexAcrossFlats: 12,
    threadStandard: "asmeb1.20.1",
  })
  expect(getPushFitElbowDimensions().colletHousingMargin).toBeCloseTo(1, 6)
})

test("pushfitelbow supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pushfitelbow_tubeod8mm_npt0.25in_r18mm_ends(collet,male)_collet(sleeved)_angle90deg_releaseod12.5mm_bodyod15mm_hexaf14mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("pushfitelbow")
  if (parsed.fn !== "pushfitelbow") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pushFitElbowModelPropsSchema.parse({})).toBeDefined()
})

test("pushfitelbow rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("pushfitelbow_unknownselector(bad)")).toThrow()
  expect(() =>
    parseModelString("pushfitelbow_releaseod12mm_bodyod11mm"),
  ).toThrow()
})

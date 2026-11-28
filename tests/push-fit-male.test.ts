import { expect, test } from "bun:test"
import {
  getPushFitMaleDimensions,
  modelDefinitionSchema,
  parseModelString,
  pushFitMaleModelPropsSchema,
} from "../src"

test("pushfitmale resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pushfitmale_tubeod6mm_npt0.125in_l25mm_ends(collet,male)_collet(sleeved)_releaseod10mm_bodyod12mm_hexaf12mm_bore4mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "pushfitmale",
    tubeOuterDiameter: 6,
    nominalPipeSize: 3.175,
    overallLength: 25,
    ends: ["collet", "male"],
    colletStyle: "sleeved",
    releaseRingOuterDiameter: 10,
    bodyOuterDiameter: 12,
    hexAcrossFlats: 12,
    throughBoreDiameter: 4,
    threadStandard: "asmeb1.20.1",
  })
  expect(getPushFitMaleDimensions().colletAnnularLip).toBeCloseTo(2, 6)
})

test("pushfitmale supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pushfitmale_tubeod8mm_npt0.25in_l29mm_ends(collet,male)_collet(sleeved)_releaseod12.5mm_bodyod15mm_hexaf14mm_bore5.5mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("pushfitmale")
  if (parsed.fn !== "pushfitmale") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pushFitMaleModelPropsSchema.parse({})).toBeDefined()
})

test("pushfitmale rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("pushfitmale_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("pushfitmale_tubeod8mm_releaseod7mm")).toThrow()
})

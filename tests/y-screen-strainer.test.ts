import { expect, test } from "bun:test"
import {
  getYScreenStrainerDimensions,
  modelDefinitionSchema,
  parseModelString,
  yScreenStrainerModelPropsSchema,
} from "../src"

test("yscreenstrainer resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "yscreenstrainer_npt0.5in_l90mm_ends(female,female)_branchangle45deg_pocketod30mm_pocketl50mm_cap(hex)_hexaf25mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "yscreenstrainer",
    nominalPipeSize: 12.7,
    faceToFaceLength: 90,
    ends: ["female", "female"],
    pocketBranchAngle: 45,
    screenPocketOuterDiameter: 30,
    screenPocketLength: 50,
    cleanoutCapStyle: "hex",
    cleanoutHexAcrossFlats: 25,
    threadStandard: "asmeb1.20.1",
  })
  expect(getYScreenStrainerDimensions().radialScreenClearance).toBeCloseTo(
    8.65,
    6,
  )
})

test("yscreenstrainer supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "yscreenstrainer_npt0.75in_l110mm_ends(female,female)_branchangle45deg_pocketod38mm_pocketl65mm_cap(hex)_hexaf32mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("yscreenstrainer")
  if (parsed.fn !== "yscreenstrainer") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(yScreenStrainerModelPropsSchema.parse({})).toBeDefined()
})

test("yscreenstrainer rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("yscreenstrainer_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("yscreenstrainer_npt0.75in_pocketod16mm"),
  ).toThrow()
})

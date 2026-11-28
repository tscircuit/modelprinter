import { expect, test } from "bun:test"
import {
  getRackCaseDimensions,
  modelDefinitionSchema,
  parseModelString,
  rackCaseModelPropsSchema,
} from "../src"

test("rackcase resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rackcase_interface(EIA310D19in1U)_w482.6mm_bodyw440mm_d250mm_h43.7mm_unit44.45mm_t2mm_hole6.5mm_hp(465.1mm,31.75mm)_ears(front)",
  )
  expect(parsed).toEqual({
    fn: "rackcase",
    rackInterfaceStandard: "eia310d19in1u",
    panelSpanWidth: 482.6,
    chassisBodyWidth: 440,
    chassisDepth: 250,
    panelHeight: 43.7,
    rackUnitPitch: 44.45,
    sheetThickness: 2,
    earHoleDiameter: 6.5,
    earHolePitch: [465.1, 31.75],
    earPosition: "front",
  })
  expect(getRackCaseDimensions().singleEarProjectionWidth).toBeCloseTo(21.3, 6)
})

test("rackcase supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rackcase_interface(EIA310D19in1U)_w482.6mm_bodyw436mm_d320mm_h43.7mm_unit44.45mm_t2mm_hole6.5mm_hp(465.1mm,31.75mm)_ears(front)",
  )
  expect(parsed.fn).toBe("rackcase")
  if (parsed.fn !== "rackcase") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rackCaseModelPropsSchema.parse({})).toBeDefined()
})

test("rackcase rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("rackcase_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("rackcase_w482.6mm_bodyw490mm")).toThrow()
})

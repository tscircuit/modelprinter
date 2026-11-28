import { expect, test } from "bun:test"
import {
  getRivetShelfBeamDimensions,
  modelDefinitionSchema,
  parseModelString,
  rivetShelfBeamModelPropsSchema,
} from "../src"

test("rivetshelfbeam resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rivetshelfbeam_l900mm_h65mm_w35mm_t2mm_stepw20mm_steph20mm_studsperend2_studpitch38mm_stem6mm_head12mm_headt3mm_neck3mm",
  )
  expect(parsed).toEqual({
    fn: "rivetshelfbeam",
    length: 900,
    height: 65,
    width: 35,
    thickness: 2,
    stepWidth: 20,
    stepHeight: 20,
    studsPerEnd: 2,
    studPitch: 38,
    stemDiameter: 6,
    headDiameter: 12,
    headThickness: 3,
    neckLength: 3,
  })
  expect(getRivetShelfBeamDimensions().lowerWebHeight).toBeCloseTo(45, 6)
})

test("rivetshelfbeam supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rivetshelfbeam_l1200mm_h75mm_w40mm_studpitch50.8mm",
  )
  expect(parsed.fn).toBe("rivetshelfbeam")
  if (parsed.fn !== "rivetshelfbeam") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rivetShelfBeamModelPropsSchema.parse({})).toBeDefined()
})

test("rivetshelfbeam rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rivetshelfbeam_spec(legacy)")).toThrow()
  expect(() => parseModelString("rivetshelfbeam_h65mm_steph66mm")).toThrow()
})

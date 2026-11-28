import { expect, test } from "bun:test"
import {
  getSpindleCartridgeDimensions,
  modelDefinitionSchema,
  parseModelString,
  spindleCartridgeModelPropsSchema,
} from "../src"

test("spindlecartridge resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "spindlecartridge_bodyod80mm_l180mm_flangeod120mm_flanget12mm_rearpilot60mm_pilotl10mm_holes4_hole9mm_pcd100mm_nosed40mm_nosel30mm_axisbore20mm",
  )
  expect(parsed).toEqual({
    fn: "spindlecartridge",
    bodyOuterDiameter: 80,
    length: 180,
    flangeOuterDiameter: 120,
    flangeThickness: 12,
    rearPilotDiameter: 60,
    pilotLength: 10,
    holes: 4,
    holeDiameter: 9,
    boltCircleDiameter: 100,
    noseDiameter: 40,
    noseLength: 30,
    axisBoreDiameter: 20,
  })
  expect(getSpindleCartridgeDimensions().totalAxialLength).toBeCloseTo(220, 6)
})

test("spindlecartridge supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "spindlecartridge_bodyod100mm_flangeod145mm_pcd122mm_l220mm",
  )
  expect(parsed.fn).toBe("spindlecartridge")
  if (parsed.fn !== "spindlecartridge") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(spindleCartridgeModelPropsSchema.parse({})).toBeDefined()
})

test("spindlecartridge rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("spindlecartridge_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("spindlecartridge_nosed30mm_axisbore35mm"),
  ).toThrow()
})

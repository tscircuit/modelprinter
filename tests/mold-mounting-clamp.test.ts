import { expect, test } from "bun:test"
import {
  getMoldMountingClampDimensions,
  modelDefinitionSchema,
  moldMountingClampModelPropsSchema,
  parseModelString,
} from "../src"

test("moldmountingclamp resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "moldmountingclamp_l100mm_w50mm_h45mm_hookl20mm_hookd10mm_pivot12mm_wedgeangle12deg_mounts4_hole8.5mm_pitchx80mm_pitchy30mm_wedgel40mm_wedgew20mm_drivem12",
  )
  expect(parsed).toEqual({
    fn: "moldmountingclamp",
    length: 100,
    width: 50,
    height: 45,
    hookLength: 20,
    hookDrop: 10,
    pivotDiameter: 12,
    wedgeAngle: 12,
    mounts: 4,
    holeDiameter: 8.5,
    pitchX: 80,
    pitchY: 30,
    wedgeLength: 40,
    wedgeWidth: 20,
    driveThreadDiameter: 12,
  })
  expect(getMoldMountingClampDimensions().housingSideWallThickness).toBeCloseTo(
    15,
    6,
  )
})

test("moldmountingclamp supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "moldmountingclamp_l125mm_w60mm_h55mm_pitchx100mm_pitchy40mm",
  )
  expect(parsed.fn).toBe("moldmountingclamp")
  if (parsed.fn !== "moldmountingclamp") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(moldMountingClampModelPropsSchema.parse({})).toBeDefined()
})

test("moldmountingclamp rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("moldmountingclamp_spec(legacy)")).toThrow()
  expect(() => parseModelString("moldmountingclamp_w50mm_wedgew52mm")).toThrow()
})

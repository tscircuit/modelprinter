import { expect, test } from "bun:test"
import {
  cartonFlowBrakeRollerModelPropsSchema,
  getCartonFlowBrakeRollerDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("cartonflowbrakeroller resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "cartonflowbrakeroller_od50mm_w45mm_wall2mm_axle8mm_shoes3_shoeod36mm_shoeh10mm_shoearc60deg_pivot4mm_endcaps3mm",
  )
  expect(parsed).toEqual({
    fn: "cartonflowbrakeroller",
    outerDiameter: 50,
    faceWidth: 45,
    shellWall: 2,
    axleDiameter: 8,
    shoes: 3,
    shoeOuterDiameter: 36,
    shoeAxialWidth: 10,
    shoeArcAngle: 60,
    shoePivotDiameter: 4,
    endCapThickness: 3,
  })
  expect(getCartonFlowBrakeRollerDimensions().drumInnerDiameter).toBeCloseTo(
    46,
    6,
  )
})

test("cartonflowbrakeroller supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "cartonflowbrakeroller_od60mm_w55mm_wall2.5mm_axle10mm_shoes3_shoeod44mm_shoeh12mm_shoearc60deg_pivot5mm_endcaps3.5mm",
  )
  expect(parsed.fn).toBe("cartonflowbrakeroller")
  if (parsed.fn !== "cartonflowbrakeroller") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(cartonFlowBrakeRollerModelPropsSchema.parse({})).toBeDefined()
})

test("cartonflowbrakeroller rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("cartonflowbrakeroller_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("cartonflowbrakeroller_od50mm_wall2mm_shoeod48mm"),
  ).toThrow()
})

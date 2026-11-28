import { expect, test } from "bun:test"
import {
  getSpindleNoseAdapterDimensions,
  modelDefinitionSchema,
  parseModelString,
  spindleNoseAdapterModelPropsSchema,
} from "../src"

test("spindlenoseadapter resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "spindlenoseadapter_od120mm_t25mm_pilotd60mm_piloth5mm_bore20mm_holes6_hole8.5mm_pcd90mm_drivekeys3_keyw10mm_keyd5mm_keyr50mm_holeclock30deg_keyclock0deg",
  )
  expect(parsed).toEqual({
    fn: "spindlenoseadapter",
    outerDiameter: 120,
    thickness: 25,
    pilotDiameter: 60,
    pilotHeight: 5,
    boreDiameter: 20,
    holes: 6,
    holeDiameter: 8.5,
    boltCircleDiameter: 90,
    driveKeys: 3,
    keyWidth: 10,
    keyDepth: 5,
    keyRadius: 50,
    holeClockAngle: 30,
    keyClockAngle: 0,
  })
  expect(getSpindleNoseAdapterDimensions().totalPlateHeight).toBeCloseTo(30, 6)
})

test("spindlenoseadapter supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "spindlenoseadapter_od160mm_pilotd80mm_pcd125mm_keyr65mm_keyclock15deg",
  )
  expect(parsed.fn).toBe("spindlenoseadapter")
  if (parsed.fn !== "spindlenoseadapter") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(spindleNoseAdapterModelPropsSchema.parse({})).toBeDefined()
})

test("spindlenoseadapter rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("spindlenoseadapter_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("spindlenoseadapter_pilotd50mm_bore55mm"),
  ).toThrow()
})

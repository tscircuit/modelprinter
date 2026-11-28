import { expect, test } from "bun:test"
import {
  getQuillHousingDimensions,
  modelDefinitionSchema,
  parseModelString,
  quillHousingModelPropsSchema,
} from "../src"

test("quillhousing resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "quillhousing_bore50mm_od66mm_l150mm_flangeod100mm_flanget12mm_holes4_hole9mm_pcd80mm_clock45deg",
  )
  expect(parsed).toEqual({
    fn: "quillhousing",
    boreDiameter: 50,
    outerDiameter: 66,
    length: 150,
    flangeOuterDiameter: 100,
    flangeThickness: 12,
    holes: 4,
    holeDiameter: 9,
    boltCircleDiameter: 80,
    clockAngle: 45,
  })
  expect(getQuillHousingDimensions().barrelWallThickness).toBeCloseTo(8, 6)
})

test("quillhousing supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "quillhousing_bore60mm_od80mm_flangeod120mm_pcd100mm_l180mm",
  )
  expect(parsed.fn).toBe("quillhousing")
  if (parsed.fn !== "quillhousing") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(quillHousingModelPropsSchema.parse({})).toBeDefined()
})

test("quillhousing rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("quillhousing_spec(legacy)")).toThrow()
  expect(() => parseModelString("quillhousing_bore70mm_od66mm")).toThrow()
})

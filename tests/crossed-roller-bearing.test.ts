import { expect, test } from "bun:test"
import {
  crossedRollerBearingModelPropsSchema,
  getCrossedRollerBearingDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("crossedrollerbearing resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "crossedrollerbearing_id50mm_od80mm_w13mm_rows1_pcd68mm_holed3mm_faceholes",
  )
  expect(parsed).toEqual({
    fn: "crossedrollerbearing",
    innerDiameter: 50,
    outerDiameter: 80,
    width: 13,
    rows: 1,
    boltPcd: 68,
    holeDiameter: 3,
    faceHoles: true,
  })
  expect(
    getCrossedRollerBearingDimensions().radialSectionThickness,
  ).toBeCloseTo(15, 6)
})

test("crossedrollerbearing supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "crossedrollerbearing_id70mm_od110mm_w16mm_pcd92mm_holed4.5mm",
  )
  expect(parsed.fn).toBe("crossedrollerbearing")
  if (parsed.fn !== "crossedrollerbearing") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(crossedRollerBearingModelPropsSchema.parse({})).toBeDefined()
})

test("crossedrollerbearing rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("crossedrollerbearing_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("crossedrollerbearing_id50mm_od80mm_pcd79mm_holed4mm"),
  ).toThrow()
})

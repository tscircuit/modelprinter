import { expect, test } from "bun:test"
import {
  getToolTurretDiscDimensions,
  modelDefinitionSchema,
  parseModelString,
  toolTurretDiscModelPropsSchema,
} from "../src"

test("toolturretdisc resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "toolturretdisc_od200mm_t40mm_pockets6_pocketw20mm_pocketh20mm_pocketd25mm_bore40mm_keyw12mm_keyd3mm_holes4_hole9mm_pcd70mm_clock0deg",
  )
  expect(parsed).toEqual({
    fn: "toolturretdisc",
    outerDiameter: 200,
    thickness: 40,
    pockets: 6,
    pocketWidth: 20,
    pocketHeight: 20,
    pocketDepth: 25,
    boreDiameter: 40,
    keywayWidth: 12,
    keywayDepth: 3,
    holes: 4,
    holeDiameter: 9,
    boltCircleDiameter: 70,
    clockAngle: 0,
  })
  expect(getToolTurretDiscDimensions().radialWebToBoltCircle).toBeCloseTo(40, 6)
})

test("toolturretdisc supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "toolturretdisc_od240mm_t48mm_pockets8_bore50mm_pcd90mm_clock15deg",
  )
  expect(parsed.fn).toBe("toolturretdisc")
  if (parsed.fn !== "toolturretdisc") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(toolTurretDiscModelPropsSchema.parse({})).toBeDefined()
})

test("toolturretdisc rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("toolturretdisc_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("toolturretdisc_od200mm_bore40mm_pocketd85mm"),
  ).toThrow()
})

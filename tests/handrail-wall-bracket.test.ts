import { expect, test } from "bun:test"
import {
  getHandrailWallBracketDimensions,
  handrailWallBracketModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("handrailwallbracket resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "handrailwallbracket_railod40mm_saddler20mm_saddleangle120deg_saddlew30mm_reach75mm_armd12mm_base65mm_baset6mm_holes3_hole6.6mm_pcd45mm_clock90deg",
  )
  expect(parsed).toEqual({
    fn: "handrailwallbracket",
    railOuterDiameter: 40,
    saddleRadius: 20,
    saddleAngle: 120,
    saddleWidth: 30,
    wallReach: 75,
    armDiameter: 12,
    baseDiameter: 65,
    baseThickness: 6,
    holes: 3,
    holeDiameter: 6.6,
    boltCircleDiameter: 45,
    clockAngle: 90,
  })
  expect(getHandrailWallBracketDimensions().wallClearanceGap).toBeCloseTo(55, 6)
})

test("handrailwallbracket supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "handrailwallbracket_railod48mm_saddler24mm_reach85mm_base75mm_pcd54mm",
  )
  expect(parsed.fn).toBe("handrailwallbracket")
  if (parsed.fn !== "handrailwallbracket") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(handrailWallBracketModelPropsSchema.parse({})).toBeDefined()
})

test("handrailwallbracket rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("handrailwallbracket_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("handrailwallbracket_railod40mm_saddler14mm"),
  ).toThrow()
})

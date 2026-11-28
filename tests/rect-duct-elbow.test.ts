import { expect, test } from "bun:test"
import {
  getRectDuctElbowDimensions,
  modelDefinitionSchema,
  parseModelString,
  rectDuctElbowModelPropsSchema,
} from "../src"

test("rectductelbow resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rectductelbow_w200mm_h100mm_rcenter150mm_angle90deg_wall0.8mm_flange20mm_holes4_hole6.6mm_pitchx220mm_pitchy120mm",
  )
  expect(parsed).toEqual({
    fn: "rectductelbow",
    width: 200,
    height: 100,
    centerRadius: 150,
    bendAngle: 90,
    wallThickness: 0.8,
    flangeWidth: 20,
    holes: 4,
    holeDiameter: 6.6,
    pitchX: 220,
    pitchY: 120,
  })
  expect(getRectDuctElbowDimensions().throatInnerRadius).toBeCloseTo(50, 6)
})

test("rectductelbow supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rectductelbow_w250mm_h150mm_rcenter200mm_pitchx270mm_pitchy170mm",
  )
  expect(parsed.fn).toBe("rectductelbow")
  if (parsed.fn !== "rectductelbow") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rectDuctElbowModelPropsSchema.parse({})).toBeDefined()
})

test("rectductelbow rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rectductelbow_spec(legacy)")).toThrow()
  expect(() => parseModelString("rectductelbow_w200mm_rcenter90mm")).toThrow()
})

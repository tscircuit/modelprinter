import { expect, test } from "bun:test"
import {
  getRackCantileverArmDimensions,
  modelDefinitionSchema,
  parseModelString,
  rackCantileverArmModelPropsSchema,
} from "../src"

test("rackcantileverarm resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rackcantileverarm_l600mm_rootw50mm_rooth100mm_tiph40mm_wall3mm_tipstop20mm_socketw90mm_socketd70mm_socketh150mm_holes2_hole12mm_pitch100mm",
  )
  expect(parsed).toEqual({
    fn: "rackcantileverarm",
    length: 600,
    rootWidth: 50,
    rootHeight: 100,
    tipHeight: 40,
    wallThickness: 3,
    tipStopHeight: 20,
    socketWidth: 90,
    socketDepth: 70,
    socketHeight: 150,
    holes: 2,
    holeDiameter: 12,
    holePitch: 100,
  })
  expect(getRackCantileverArmDimensions().taperDropHeight).toBeCloseTo(60, 6)
})

test("rackcantileverarm supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rackcantileverarm_l800mm_rooth120mm_tiph45mm_socketh180mm_pitch120mm",
  )
  expect(parsed.fn).toBe("rackcantileverarm")
  if (parsed.fn !== "rackcantileverarm") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rackCantileverArmModelPropsSchema.parse({})).toBeDefined()
})

test("rackcantileverarm rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rackcantileverarm_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("rackcantileverarm_rooth100mm_tiph110mm"),
  ).toThrow()
})

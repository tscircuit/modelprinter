import { expect, test } from "bun:test"
import {
  getTwistLockConnectorDimensions,
  modelDefinitionSchema,
  parseModelString,
  twistLockConnectorModelPropsSchema,
} from "../src"

test("twistlockconnector resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "twistlockconnector_od35mm_l55mm_flangeod52mm_flanget3mm_blades3_hole4mm_pcd45mm_panelflange",
  )
  expect(parsed).toEqual({
    fn: "twistlockconnector",
    bodyOuterDiameter: 35,
    overallLength: 55,
    flangeOuterDiameter: 52,
    flangeThickness: 3,
    blades: 3,
    mountHoleDiameter: 4,
    mountBoltCircle: 45,
    panelFlange: true,
  })
  expect(getTwistLockConnectorDimensions().rearBodyLength).toBeCloseTo(52, 6)
})

test("twistlockconnector supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "twistlockconnector_od40mm_l62mm_flangeod58mm_flanget3.5mm_blades3_hole4.5mm_pcd50mm",
  )
  expect(parsed.fn).toBe("twistlockconnector")
  if (parsed.fn !== "twistlockconnector") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(twistLockConnectorModelPropsSchema.parse({})).toBeDefined()
})

test("twistlockconnector rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("twistlockconnector_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("twistlockconnector_od35mm_flangeod52mm_pcd51mm_hole4mm"),
  ).toThrow()
})

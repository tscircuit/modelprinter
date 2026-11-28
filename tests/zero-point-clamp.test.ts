import { expect, test } from "bun:test"
import {
  getZeroPointClampDimensions,
  modelDefinitionSchema,
  parseModelString,
  zeroPointClampModelPropsSchema,
} from "../src"

test("zeropointclamp resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "zeropointclamp_od80mm_h35mm_socket20mm_socketdepth20mm_flange100mm_flanget8mm_mounts4_hole6.6mm_pcd90mm_portm6_portz15mm_ballpockets6_balld6mm_ballpcd23mm",
  )
  expect(parsed).toEqual({
    fn: "zeropointclamp",
    outerDiameter: 80,
    height: 35,
    socketDiameter: 20,
    socketDepth: 20,
    flangeDiameter: 100,
    flangeThickness: 8,
    mounts: 4,
    holeDiameter: 6.6,
    boltCircleDiameter: 90,
    portThreadDiameter: 6,
    portZ: 15,
    ballPockets: 6,
    ballDiameter: 6,
    ballCircleDiameter: 23,
  })
  expect(getZeroPointClampDimensions().flangeRadialOverhang).toBeCloseTo(10, 6)
})

test("zeropointclamp supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "zeropointclamp_od100mm_flange125mm_pcd112mm_socket25mm_ballpcd29mm",
  )
  expect(parsed.fn).toBe("zeropointclamp")
  if (parsed.fn !== "zeropointclamp") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(zeroPointClampModelPropsSchema.parse({})).toBeDefined()
})

test("zeropointclamp rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("zeropointclamp_spec(legacy)")).toThrow()
  expect(() => parseModelString("zeropointclamp_od110mm_flange100mm")).toThrow()
})

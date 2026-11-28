import { expect, test } from "bun:test"
import {
  getRobotToolChangerDimensions,
  modelDefinitionSchema,
  parseModelString,
  robotToolChangerModelPropsSchema,
} from "../src"

test("robottoolchanger resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "robottoolchanger_od80mm_h40mm_pilot30mm_pilotl5mm_baseholes4_hole6.6mm_pcd60mm_ballpockets6_ball6mm_ballpcd50mm_socketdepth15mm_lockstroke3mm_ballclock0deg_mountclock45deg",
  )
  expect(parsed).toEqual({
    fn: "robottoolchanger",
    outerDiameter: 80,
    height: 40,
    pilotDiameter: 30,
    pilotLength: 5,
    baseHoles: 4,
    holeDiameter: 6.6,
    boltCircleDiameter: 60,
    ballPockets: 6,
    ballDiameter: 6,
    ballCircleDiameter: 50,
    socketDepth: 15,
    lockStroke: 3,
    ballClockAngle: 0,
    mountClockAngle: 45,
  })
  expect(
    getRobotToolChangerDimensions().pilotToBallRadialClearance,
  ).toBeCloseTo(10, 6)
})

test("robottoolchanger supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "robottoolchanger_od100mm_pcd80mm_ballpcd64mm_pilot40mm_ballclock15deg",
  )
  expect(parsed.fn).toBe("robottoolchanger")
  if (parsed.fn !== "robottoolchanger") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(robotToolChangerModelPropsSchema.parse({})).toBeDefined()
})

test("robottoolchanger rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("robottoolchanger_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("robottoolchanger_od80mm_pcd78mm_hole6.6mm"),
  ).toThrow()
})

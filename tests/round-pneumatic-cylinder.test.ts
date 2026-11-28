import { expect, test } from "bun:test"
import {
  getRoundPneumaticCylinderDimensions,
  modelDefinitionSchema,
  parseModelString,
  roundPneumaticCylinderModelPropsSchema,
} from "../src"

test("roundpneumaticcylinder resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "roundpneumaticcylinder_bore20mm_stroke50mm_bodyod25mm_action(double)_rodod8mm_endcaps(threaded)_mount(rearreye)_eyeid6mm_capl10mm_npt0.125in_ports2_threadstandard(asmeb1.20.1)_portgender(female)_portlayout(sideendcaps)",
  )
  expect(parsed).toEqual({
    fn: "roundpneumaticcylinder",
    boreDiameter: 20,
    strokeLength: 50,
    barrelOuterDiameter: 25,
    cylinderAction: "double",
    pistonRodDiameter: 8,
    endCapConstruction: "threaded",
    mountStyle: "rearreye",
    rearEyeHoleDiameter: 6,
    endCapLength: 10,
    portPipeSize: 3.175,
    ports: 2,
    threadStandard: "asmeb1.20.1",
    portGender: "female",
    portLayout: "sideendcaps",
  })
  expect(getRoundPneumaticCylinderDimensions().barrelWallThickness).toBeCloseTo(
    2.5,
    6,
  )
})

test("roundpneumaticcylinder supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "roundpneumaticcylinder_bore25mm_stroke80mm_bodyod30mm_action(double)_rodod10mm_endcaps(threaded)_mount(reareye)_eyeid8mm_capl12mm_npt0.125in_ports2_threadstandard(asmeb1.20.1)_portgender(female)_portlayout(sideendcaps)",
  )
  expect(parsed.fn).toBe("roundpneumaticcylinder")
  if (parsed.fn !== "roundpneumaticcylinder") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(roundPneumaticCylinderModelPropsSchema.parse({})).toBeDefined()
})

test("roundpneumaticcylinder rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("roundpneumaticcylinder_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("roundpneumaticcylinder_bore25mm_bodyod24mm"),
  ).toThrow()
})

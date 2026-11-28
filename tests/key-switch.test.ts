import { expect, test } from "bun:test"
import {
  getKeySwitchDimensions,
  keySwitchModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("keyswitch resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "keyswitch_cutout19mm_headod22mm_l35mm_positions2_turn90deg_straightslot_threadnut_rearcontacts",
  )
  expect(parsed).toEqual({
    fn: "keyswitch",
    panelCutoutDiameter: 19,
    bezelOuterDiameter: 22,
    overallLength: 35,
    positions: 2,
    turnAngle: 90,
    straightKeySlot: true,
    threadNutMount: true,
    rearContacts: true,
  })
  expect(getKeySwitchDimensions().bezelRadialFlange).toBeCloseTo(1.5, 6)
})

test("keyswitch supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "keyswitch_cutout22mm_headod26mm_l42mm_positions3_turn45deg",
  )
  expect(parsed.fn).toBe("keyswitch")
  if (parsed.fn !== "keyswitch") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(keySwitchModelPropsSchema.parse({})).toBeDefined()
})

test("keyswitch rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("keyswitch_spec(legacy)")).toThrow()
  expect(() => parseModelString("keyswitch_cutout22mm_headod22mm")).toThrow()
})

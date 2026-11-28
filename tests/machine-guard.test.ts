import { expect, test } from "bun:test"
import {
  getMachineGuardDimensions,
  machineGuardModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("machineguard resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "machineguard_w400mm_h300mm_depth150mm_wall3mm_frontr200mm_tabs4_tabw20mm_tabt3mm_hole6.6mm_pitchx440mm_pitchy130mm",
  )
  expect(parsed).toEqual({
    fn: "machineguard",
    width: 400,
    height: 300,
    depth: 150,
    wallThickness: 3,
    frontRadius: 200,
    tabs: 4,
    tabWidth: 20,
    tabThickness: 3,
    holeDiameter: 6.6,
    pitchX: 440,
    pitchY: 130,
  })
  expect(getMachineGuardDimensions().overallSpanWithTabs).toBeCloseTo(440, 6)
})

test("machineguard supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "machineguard_w500mm_h350mm_frontr250mm_pitchx540mm_pitchy130mm",
  )
  expect(parsed.fn).toBe("machineguard")
  if (parsed.fn !== "machineguard") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(machineGuardModelPropsSchema.parse({})).toBeDefined()
})

test("machineguard rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("machineguard_spec(legacy)")).toThrow()
  expect(() => parseModelString("machineguard_tabw6mm_hole8mm")).toThrow()
})

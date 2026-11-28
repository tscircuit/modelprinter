import { expect, test } from "bun:test"
import {
  getMachineBedDimensions,
  machineBedModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("machinebed resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "machinebed_l600mm_w200mm_h100mm_wall10mm_railw30mm_railh15mm_railpitch120mm_ribs5_ribt8mm_mounts6_hole12mm_pitchx250mm_pitchy160mm",
  )
  expect(parsed).toEqual({
    fn: "machinebed",
    length: 600,
    width: 200,
    height: 100,
    wallThickness: 10,
    railWidth: 30,
    railHeight: 15,
    railPitch: 120,
    ribs: 5,
    ribThickness: 8,
    mounts: 6,
    holeDiameter: 12,
    pitchX: 250,
    pitchY: 160,
  })
  expect(getMachineBedDimensions().innerTroughWidth).toBeCloseTo(90, 6)
})

test("machinebed supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "machinebed_l800mm_w250mm_railpitch160mm_pitchx350mm_pitchy200mm",
  )
  expect(parsed.fn).toBe("machinebed")
  if (parsed.fn !== "machinebed") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(machineBedModelPropsSchema.parse({})).toBeDefined()
})

test("machinebed rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("machinebed_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("machinebed_w200mm_railpitch190mm_railw30mm"),
  ).toThrow()
})

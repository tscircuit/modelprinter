import { expect, test } from "bun:test"
import {
  getTiltingViseBaseDimensions,
  modelDefinitionSchema,
  parseModelString,
  tiltingViseBaseModelPropsSchema,
} from "../src"

test("tiltingvisebase resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "tiltingvisebase_w160mm_l180mm_h100mm_baset12mm_rockerr80mm_rockert10mm_sidegap120mm_arcslotw10mm_arcr70mm_arcsweep90deg_mounts4_hole9mm_pitchx150mm_pitchy130mm",
  )
  expect(parsed).toEqual({
    fn: "tiltingvisebase",
    width: 160,
    length: 180,
    height: 100,
    baseThickness: 12,
    rockerRadius: 80,
    rockerThickness: 10,
    sideGap: 120,
    arcSlotWidth: 10,
    arcSlotRadius: 70,
    arcSweepAngle: 90,
    mounts: 4,
    holeDiameter: 9,
    pitchX: 150,
    pitchY: 130,
  })
  expect(getTiltingViseBaseDimensions().outerRockerSpan).toBeCloseTo(140, 6)
})

test("tiltingvisebase supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "tiltingvisebase_w190mm_l210mm_h115mm_sidegap140mm_pitchx170mm_pitchy155mm",
  )
  expect(parsed.fn).toBe("tiltingvisebase")
  if (parsed.fn !== "tiltingvisebase") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(tiltingViseBaseModelPropsSchema.parse({})).toBeDefined()
})

test("tiltingvisebase rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("tiltingvisebase_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("tiltingvisebase_rockerr80mm_arcr85mm"),
  ).toThrow()
})

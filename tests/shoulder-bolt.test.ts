import { expect, test } from "bun:test"
import {
  getShoulderBoltDimensions,
  modelDefinitionSchema,
  parseModelString,
  shoulderBoltModelPropsSchema,
} from "../src"

test("shoulderbolt resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "shoulderbolt_spec(custom)_m5_d6mm_shoulder15mm_threadl5mm_headod10mm_headh4mm_drive(hexsocket)_socketaf3mm_socketh2.5mm",
  )
  expect(parsed).toEqual({
    fn: "shoulderbolt",
    spec: "custom",
    threadDiameter: 5,
    shoulderDiameter: 6,
    shoulderLength: 15,
    threadLength: 5,
    headOuterDiameter: 10,
    headHeight: 4,
    driveStyle: "hexsocket",
    socketAcrossFlats: 3,
    socketDepth: 2.5,
  })
  expect(getShoulderBoltDimensions().underHeadBearingAnnulus).toBeCloseTo(2, 6)
})

test("shoulderbolt supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "shoulderbolt_spec(custom)_m6_d8mm_shoulder20mm_threadl6mm_headod13mm_headh5.5mm_drive(hexsocket)_socketaf4mm_socketh3.5mm",
  )
  expect(parsed.fn).toBe("shoulderbolt")
  if (parsed.fn !== "shoulderbolt") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(shoulderBoltModelPropsSchema.parse({})).toBeDefined()
})

test("shoulderbolt rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("shoulderbolt_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("shoulderbolt_m6_d5mm")).toThrow()
})

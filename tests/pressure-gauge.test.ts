import { expect, test } from "bun:test"
import {
  getPressureGaugeDimensions,
  modelDefinitionSchema,
  parseModelString,
  pressureGaugeModelPropsSchema,
} from "../src"

test("pressuregauge resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pressuregauge_dialod50mm_npt0.25in_depth25mm_mount(bottomstem)_case(round)_bezelod54mm_stem(male)_dial(plain)_steml15mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed).toEqual({
    fn: "pressuregauge",
    dialOuterDiameter: 50,
    stemPipeSize: 6.35,
    caseDepth: 25,
    mountLocation: "bottomstem",
    caseShape: "round",
    bezelOuterDiameter: 54,
    stemGender: "male",
    dialFaceStyle: "plain",
    stemLength: 15,
    threadStandard: "asmeb1.20.1",
  })
  expect(getPressureGaugeDimensions().bezelRadialOverhang).toBeCloseTo(2, 6)
})

test("pressuregauge supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pressuregauge_dialod63mm_npt0.25in_depth30mm_mount(bottomstem)_case(round)_bezelod68mm_stem(male)_dial(plain)_steml18mm_threadstandard(asmeb1.20.1)",
  )
  expect(parsed.fn).toBe("pressuregauge")
  if (parsed.fn !== "pressuregauge") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pressureGaugeModelPropsSchema.parse({})).toBeDefined()
})

test("pressuregauge rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("pressuregauge_unknownselector(bad)")).toThrow()
  expect(() =>
    parseModelString("pressuregauge_dialod60mm_bezelod55mm"),
  ).toThrow()
})

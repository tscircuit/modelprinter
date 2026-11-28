import { expect, test } from "bun:test"
import {
  getPipeGroovedTeeDimensions,
  modelDefinitionSchema,
  parseModelString,
  pipeGroovedTeeModelPropsSchema,
} from "../src"

test("pipegroovedtee resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pipegroovedtee_pipeod33.4mm_span110mm_branchangle90deg_groovew4mm_grooved30mm_wall2.6mm_customgrooved",
  )
  expect(parsed).toEqual({
    fn: "pipegroovedtee",
    pipeOuterDiameter: 33.4,
    runSpan: 110,
    branchAngle: 90,
    grooveWidth: 4,
    grooveDiameter: 30,
    wallThickness: 2.6,
    customGrooved: true,
  })
  expect(getPipeGroovedTeeDimensions().innerRunBore).toBeCloseTo(28.2, 6)
})

test("pipegroovedtee supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pipegroovedtee_pipeod48.3mm_span140mm_branchangle90deg_groovew5mm_grooved44mm_wall3.2mm",
  )
  expect(parsed.fn).toBe("pipegroovedtee")
  if (parsed.fn !== "pipegroovedtee") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pipeGroovedTeeModelPropsSchema.parse({})).toBeDefined()
})

test("pipegroovedtee rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("pipegroovedtee_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("pipegroovedtee_pipeod33.4mm_grooved34mm"),
  ).toThrow()
})

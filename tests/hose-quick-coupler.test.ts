import { expect, test } from "bun:test"
import {
  getHoseQuickCouplerDimensions,
  hoseQuickCouplerModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("hosequickcoupler resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "hosequickcoupler_hoseid8mm_bodyod22mm_l50mm_connection(customballlock)_end(barb)_plugod12mm_lockgroove2mm_barbod9mm_sleevel20mm",
  )
  expect(parsed).toEqual({
    fn: "hosequickcoupler",
    hoseInnerDiameter: 8,
    sleeveOuterDiameter: 22,
    overallLength: 50,
    latchMechanism: "customballlock",
    tailEndStyle: "barb",
    matingPlugOuterDiameter: 12,
    ballLockGrooveWidth: 2,
    barbCrestOuterDiameter: 9,
    releaseSleeveLength: 20,
  })
  expect(getHoseQuickCouplerDimensions().socketHousingRadialWall).toBeCloseTo(
    5,
    6,
  )
})

test("hosequickcoupler supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "hosequickcoupler_hoseid10mm_bodyod26mm_l60mm_connection(customballlock)_end(barb)_plugod14mm_lockgroove2.5mm_barbod11.5mm_sleevel24mm",
  )
  expect(parsed.fn).toBe("hosequickcoupler")
  if (parsed.fn !== "hosequickcoupler") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(hoseQuickCouplerModelPropsSchema.parse({})).toBeDefined()
})

test("hosequickcoupler rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("hosequickcoupler_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("hosequickcoupler_bodyod16mm_plugod18mm"),
  ).toThrow()
})

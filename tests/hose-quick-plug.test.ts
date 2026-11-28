import { expect, test } from "bun:test"
import {
  getHoseQuickPlugDimensions,
  hoseQuickPlugModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("hosequickplug resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "hosequickplug_hoseid8mm_plugod12mm_l40mm_connection(customballlock)_end(barb)_groovew2mm_grooved10mm_barbod9mm",
  )
  expect(parsed).toEqual({
    fn: "hosequickplug",
    hoseInnerDiameter: 8,
    plugOuterDiameter: 12,
    overallLength: 40,
    latchProfile: "customballlock",
    tailEndStyle: "barb",
    lockingGrooveWidth: 2,
    lockingGrooveRootDiameter: 10,
    barbCrestOuterDiameter: 9,
  })
  expect(getHoseQuickPlugDimensions().radialDetentShoulderDepth).toBeCloseTo(
    1,
    6,
  )
})

test("hosequickplug supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "hosequickplug_hoseid10mm_plugod14mm_l48mm_connection(customballlock)_end(barb)_groovew2.5mm_grooved11.8mm_barbod11.5mm",
  )
  expect(parsed.fn).toBe("hosequickplug")
  if (parsed.fn !== "hosequickplug") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(hoseQuickPlugModelPropsSchema.parse({})).toBeDefined()
})

test("hosequickplug rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("hosequickplug_unknownselector(bad)")).toThrow()
  expect(() =>
    parseModelString("hosequickplug_plugod12mm_grooved13mm"),
  ).toThrow()
})

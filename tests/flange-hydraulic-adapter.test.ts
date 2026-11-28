import { expect, test } from "bun:test"
import {
  flangeHydraulicAdapterModelPropsSchema,
  getFlangeHydraulicAdapterDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("flangehydraulicadapter resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "flangehydraulicadapter_bore12mm_l40mm_holes4_flangew45mm_flangeh35mm_flanget8mm_holepx30mm_holepy20mm_holed5mm_flatface",
  )
  expect(parsed).toEqual({
    fn: "flangehydraulicadapter",
    boreDiameter: 12,
    overallLength: 40,
    mountHoles: 4,
    flangeWidth: 45,
    flangeHeight: 35,
    flangeThickness: 8,
    holePitchX: 30,
    holePitchY: 20,
    mountHoleDiameter: 5,
    flatFace: true,
  })
  expect(getFlangeHydraulicAdapterDimensions().rearSpigotLength).toBeCloseTo(
    32,
    6,
  )
})

test("flangehydraulicadapter supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "flangehydraulicadapter_bore16mm_l50mm_holes4_flangew55mm_flangeh44mm_flanget10mm_holepx38mm_holepy28mm_holed6.6mm",
  )
  expect(parsed.fn).toBe("flangehydraulicadapter")
  if (parsed.fn !== "flangehydraulicadapter") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(flangeHydraulicAdapterModelPropsSchema.parse({})).toBeDefined()
})

test("flangehydraulicadapter rejects parenthesized selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("flangehydraulicadapter_spec(legacy)"),
  ).toThrow()
  expect(() =>
    parseModelString("flangehydraulicadapter_flangew45mm_holepx42mm_holed5mm"),
  ).toThrow()
})

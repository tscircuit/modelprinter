import { expect, test } from "bun:test"
import {
  foldedFinHeatsinkModelPropsSchema,
  getFoldedFinHeatsinkDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("foldedfinheatsink resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "foldedfinheatsink_w40mm_l50mm_base3mm_h20mm_fint0.3mm_p4mm_folds10_holes2_hole3mm_hp40mm_finl34mm",
  )
  expect(parsed).toEqual({
    fn: "foldedfinheatsink",
    width: 40,
    length: 50,
    baseThickness: 3,
    height: 20,
    finThickness: 0.3,
    foldPitch: 4,
    folds: 10,
    holes: 2,
    holeDiameter: 3,
    holePitch: 40,
    finLength: 34,
  })
  expect(getFoldedFinHeatsinkDimensions().finHeight).toBeCloseTo(17, 6)
})

test("foldedfinheatsink supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "foldedfinheatsink_w50mm_l65mm_folds12_hp55mm_finl45mm",
  )
  expect(parsed.fn).toBe("foldedfinheatsink")
  if (parsed.fn !== "foldedfinheatsink") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(foldedFinHeatsinkModelPropsSchema.parse({})).toBeDefined()
})

test("foldedfinheatsink rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("foldedfinheatsink_spec(legacy)")).toThrow()
  expect(() => parseModelString("foldedfinheatsink_l50mm_finl55mm")).toThrow()
})

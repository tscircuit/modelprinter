import { expect, test } from "bun:test"
import {
  curtainTrackSpliceModelPropsSchema,
  getCurtainTrackSpliceDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("curtaintracksplice resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "curtaintracksplice_insidew35mm_insideh30mm_l100mm_t2mm_slot10mm_stopw2mm_stopz50mm_setscrews2_m4_screwpitch60mm",
  )
  expect(parsed).toEqual({
    fn: "curtaintracksplice",
    insideWidth: 35,
    insideHeight: 30,
    length: 100,
    thickness: 2,
    bottomSlotWidth: 10,
    stopWidth: 2,
    stopPosition: 50,
    setscrews: 2,
    setscrewThreadDiameter: 4,
    screwPitch: 60,
  })
  expect(getCurtainTrackSpliceDimensions().outerWidth).toBeCloseTo(39, 6)
})

test("curtaintracksplice supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "curtaintracksplice_insidew42mm_insideh36mm_l140mm_stopz70mm_screwpitch80mm",
  )
  expect(parsed.fn).toBe("curtaintracksplice")
  if (parsed.fn !== "curtaintracksplice") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(curtainTrackSpliceModelPropsSchema.parse({})).toBeDefined()
})

test("curtaintracksplice rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("curtaintracksplice_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("curtaintracksplice_insidew35mm_slot34mm"),
  ).toThrow()
})

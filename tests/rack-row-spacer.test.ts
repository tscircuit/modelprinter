import { expect, test } from "bun:test"
import {
  getRackRowSpacerDimensions,
  modelDefinitionSchema,
  parseModelString,
  rackRowSpacerModelPropsSchema,
} from "../src"

test("rackrowspacer resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rackrowspacer_l300mm_w80mm_h100mm_t3mm_saddleid90mm_saddledepth70mm_endholes4_hole9mm_pitchx50mm_pitchz50mm",
  )
  expect(parsed).toEqual({
    fn: "rackrowspacer",
    length: 300,
    width: 80,
    height: 100,
    thickness: 3,
    saddleInnerWidth: 90,
    saddleDepth: 70,
    endHoles: 4,
    holeDiameter: 9,
    pitchX: 50,
    pitchZ: 50,
  })
  expect(getRackRowSpacerDimensions().strutWebSpan).toBeCloseTo(160, 6)
})

test("rackrowspacer supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rackrowspacer_l400mm_h120mm_saddleid100mm_pitchz60mm",
  )
  expect(parsed.fn).toBe("rackrowspacer")
  if (parsed.fn !== "rackrowspacer") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rackRowSpacerModelPropsSchema.parse({})).toBeDefined()
})

test("rackrowspacer rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rackrowspacer_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("rackrowspacer_l300mm_saddledepth160mm"),
  ).toThrow()
})

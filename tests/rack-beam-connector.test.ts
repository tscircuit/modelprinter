import { expect, test } from "bun:test"
import {
  getRackBeamConnectorDimensions,
  modelDefinitionSchema,
  parseModelString,
  rackBeamConnectorModelPropsSchema,
} from "../src"

test("rackbeamconnector resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rackbeamconnector_h200mm_w75mm_t4mm_hooks3_hookpitch50mm_hookw7.5mm_hookdrop8mm_hookdepth12mm_throat3mm_beamholes2_hole9mm_beampitch50mm",
  )
  expect(parsed).toEqual({
    fn: "rackbeamconnector",
    height: 200,
    width: 75,
    thickness: 4,
    hooks: 3,
    hookPitch: 50,
    hookWidth: 7.5,
    hookDrop: 8,
    hookDepth: 12,
    throatGap: 3,
    beamHoles: 2,
    holeDiameter: 9,
    beamHolePitch: 50,
  })
  expect(getRackBeamConnectorDimensions().hookTipThickness).toBeCloseTo(9, 6)
})

test("rackbeamconnector supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rackbeamconnector_h250mm_w85mm_hooks4_hookpitch50mm_beampitch75mm",
  )
  expect(parsed.fn).toBe("rackbeamconnector")
  if (parsed.fn !== "rackbeamconnector") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rackBeamConnectorModelPropsSchema.parse({})).toBeDefined()
})

test("rackbeamconnector rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("rackbeamconnector_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("rackbeamconnector_throat14mm_hookdepth12mm"),
  ).toThrow()
})

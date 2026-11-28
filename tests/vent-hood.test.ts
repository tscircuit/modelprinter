import { expect, test } from "bun:test"
import {
  getVentHoodDimensions,
  modelDefinitionSchema,
  parseModelString,
  ventHoodModelPropsSchema,
} from "../src"

test("venthood resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "venthood_facew200mm_faceh200mm_depth100mm_wall1mm_neckod150mm_neckl40mm_roofangle45deg_mounts4_hole6.6mm_pitchx180mm_pitchy180mm",
  )
  expect(parsed).toEqual({
    fn: "venthood",
    faceWidth: 200,
    faceHeight: 200,
    hoodDepth: 100,
    wallThickness: 1,
    neckOuterDiameter: 150,
    neckLength: 40,
    roofAngle: 45,
    mounts: 4,
    holeDiameter: 6.6,
    pitchX: 180,
    pitchY: 180,
  })
  expect(getVentHoodDimensions().totalFrontToBackEnvelope).toBeCloseTo(140, 6)
})

test("venthood supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "venthood_facew250mm_faceh250mm_neckod180mm_pitchx225mm_pitchy225mm",
  )
  expect(parsed.fn).toBe("venthood")
  if (parsed.fn !== "venthood") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(ventHoodModelPropsSchema.parse({})).toBeDefined()
})

test("venthood rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("venthood_spec(legacy)")).toThrow()
  expect(() => parseModelString("venthood_facew200mm_neckod196mm")).toThrow()
})

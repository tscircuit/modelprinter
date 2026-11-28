import { expect, test } from "bun:test"
import {
  getHandwheelDimensions,
  handwheelModelPropsSchema,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("handwheel resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "handwheel_od100mm_bore12mm_spokes3_handled20mm_mount(keyway)_keyw4mm_handleoffset35mm_handlemount(threaded)",
  )
  expect(parsed).toEqual({
    fn: "handwheel",
    outerDiameter: 100,
    boreDiameter: 12,
    spokes: 3,
    handleGripDiameter: 20,
    hubMountStyle: "keyway",
    keywayWidth: 4,
    handleRadialOffset: 35,
    handleAttachment: "threaded",
  })
  expect(getHandwheelDimensions().outerRadius).toBeCloseTo(50, 6)
})

test("handwheel supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "handwheel_od125mm_bore16mm_spokes4_handled22mm_mount(keyway)_keyw5mm_handleoffset48mm_handlemount(threaded)",
  )
  expect(parsed.fn).toBe("handwheel")
  if (parsed.fn !== "handwheel") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(handwheelModelPropsSchema.parse({})).toBeDefined()
})

test("handwheel rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("handwheel_unknownselector(bad)")).toThrow()
  expect(() => parseModelString("handwheel_od80mm_handleoffset45mm")).toThrow()
})

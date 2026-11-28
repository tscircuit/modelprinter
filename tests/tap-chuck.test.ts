import { expect, test } from "bun:test"
import {
  getTapChuckDimensions,
  modelDefinitionSchema,
  parseModelString,
  tapChuckModelPropsSchema,
} from "../src"

test("tapchuck resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "tapchuck_shank20mm_shankl35mm_body40mm_l100mm_float10mm_socket12mm_socketl25mm_drivekeyw4mm_drivekeyd2mm_collar45mm_collarh10mm",
  )
  expect(parsed).toEqual({
    fn: "tapchuck",
    shankDiameter: 20,
    shankLength: 35,
    bodyDiameter: 40,
    overallLength: 100,
    axialFloat: 10,
    socketBore: 12,
    socketDepth: 25,
    driveKeyWidth: 4,
    driveKeyDepth: 2,
    collarDiameter: 45,
    collarHeight: 10,
  })
  expect(getTapChuckDimensions().projectedNoseLength).toBeCloseTo(65, 6)
})

test("tapchuck supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "tapchuck_shank25mm_shankl45mm_body50mm_l125mm_float12mm_socket16mm_socketl30mm_drivekeyw5mm_drivekeyd2.5mm_collar56mm_collarh12mm",
  )
  expect(parsed.fn).toBe("tapchuck")
  if (parsed.fn !== "tapchuck") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(tapChuckModelPropsSchema.parse({})).toBeDefined()
})

test("tapchuck rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("tapchuck_spec(legacy)")).toThrow()
  expect(() => parseModelString("tapchuck_body40mm_socket40mm")).toThrow()
})

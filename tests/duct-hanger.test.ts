import { expect, test } from "bun:test"
import {
  ductHangerModelPropsSchema,
  getDuctHangerDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("ducthanger resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ducthanger_ductod150mm_bandw25mm_t1mm_drop100mm_tabw25mm_tabt2mm_hole8.5mm_wrapangle180deg",
  )
  expect(parsed).toEqual({
    fn: "ducthanger",
    ductOuterDiameter: 150,
    bandWidth: 25,
    bandThickness: 1,
    dropLength: 100,
    tabWidth: 25,
    tabThickness: 2,
    holeDiameter: 8.5,
    wrapAngle: 180,
  })
  expect(getDuctHangerDimensions().totalSuspensionSpan).toBeCloseTo(250, 6)
})

test("ducthanger supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ducthanger_ductod200mm_drop140mm_bandw30mm_tabw30mm",
  )
  expect(parsed.fn).toBe("ducthanger")
  if (parsed.fn !== "ducthanger") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(ductHangerModelPropsSchema.parse({})).toBeDefined()
})

test("ducthanger rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("ducthanger_spec(legacy)")).toThrow()
  expect(() => parseModelString("ducthanger_tabw10mm_hole9mm")).toThrow()
})

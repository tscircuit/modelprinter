import { expect, test } from "bun:test"
import {
  curtainTrackHangerModelPropsSchema,
  getCurtainTrackHangerDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("curtaintrackhanger resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "curtaintrackhanger_insidew35mm_insideh30mm_w60mm_h80mm_t4mm_forkgap10mm_eyehole10.5mm_eyeod30mm_eyet6mm",
  )
  expect(parsed).toEqual({
    fn: "curtaintrackhanger",
    insideWidth: 35,
    insideHeight: 30,
    overallWidth: 60,
    overallHeight: 80,
    thickness: 4,
    forkGap: 10,
    eyeHoleDiameter: 10.5,
    eyeOuterDiameter: 30,
    eyeThickness: 6,
  })
  expect(getCurtainTrackHangerDimensions().eyeRadialWall).toBeCloseTo(9.75, 6)
})

test("curtaintrackhanger supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "curtaintrackhanger_insidew42mm_w70mm_h95mm_eyehole12.5mm_eyeod36mm",
  )
  expect(parsed.fn).toBe("curtaintrackhanger")
  if (parsed.fn !== "curtaintrackhanger") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(curtainTrackHangerModelPropsSchema.parse({})).toBeDefined()
})

test("curtaintrackhanger rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("curtaintrackhanger_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("curtaintrackhanger_eyeod30mm_eyehole28mm"),
  ).toThrow()
})

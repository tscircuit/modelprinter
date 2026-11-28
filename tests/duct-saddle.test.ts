import { expect, test } from "bun:test"
import {
  ductSaddleModelPropsSchema,
  getDuctSaddleDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("ductsaddle resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "ductsaddle_ductod150mm_contactangle120deg_w50mm_t2mm_basel160mm_basew50mm_holes2_hole8.5mm_pitch130mm",
  )
  expect(parsed).toEqual({
    fn: "ductsaddle",
    ductOuterDiameter: 150,
    contactAngle: 120,
    cradleWidth: 50,
    thickness: 2,
    baseLength: 160,
    baseWidth: 50,
    holes: 2,
    holeDiameter: 8.5,
    holePitch: 130,
  })
  expect(getDuctSaddleDimensions().baseEndMargin).toBeCloseTo(15, 6)
})

test("ductsaddle supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "ductsaddle_ductod200mm_basel210mm_pitch175mm_contactangle135deg",
  )
  expect(parsed.fn).toBe("ductsaddle")
  if (parsed.fn !== "ductsaddle") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(ductSaddleModelPropsSchema.parse({})).toBeDefined()
})

test("ductsaddle rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("ductsaddle_spec(legacy)")).toThrow()
  expect(() => parseModelString("ductsaddle_basel120mm_pitch130mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  getTSlotParallelJoinerDimensions,
  modelDefinitionSchema,
  parseModelString,
  tSlotParallelJoinerModelPropsSchema,
} from "../src"

test("tslotparalleljoiner resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "tslotparalleljoiner_w50mm_h20mm_d15mm_saddles2_saddlew20mm_gap10mm_holes2_hole5mm",
  )
  expect(parsed).toEqual({
    fn: "tslotparalleljoiner",
    width: 50,
    height: 20,
    depth: 15,
    saddles: 2,
    saddleWidth: 20,
    saddleGap: 10,
    holes: 2,
    holeDiameter: 5,
  })
  expect(getTSlotParallelJoinerDimensions().saddleCenterPitch).toBeCloseTo(
    30,
    6,
  )
})

test("tslotparalleljoiner supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "tslotparalleljoiner_w75mm_saddlew30mm_gap15mm_hole6.6mm",
  )
  expect(parsed.fn).toBe("tslotparalleljoiner")
  if (parsed.fn !== "tslotparalleljoiner") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(tSlotParallelJoinerModelPropsSchema.parse({})).toBeDefined()
})

test("tslotparalleljoiner rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("tslotparalleljoiner_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("tslotparalleljoiner_w40mm_saddlew20mm_gap10mm"),
  ).toThrow()
})

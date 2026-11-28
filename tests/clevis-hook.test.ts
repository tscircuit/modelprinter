import { expect, test } from "bun:test"
import {
  clevisHookModelPropsSchema,
  getClevisHookDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("clevishook resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "clevishook_h100mm_w65mm_body16mm_throat25mm_bendr20mm_forkgap16mm_forkt8mm_pin12mm",
  )
  expect(parsed).toEqual({
    fn: "clevishook",
    height: 100,
    width: 65,
    bodySection: 16,
    throatOpening: 25,
    bendRadius: 20,
    forkGap: 16,
    forkEarThickness: 8,
    pinDiameter: 12,
  })
  expect(getClevisHookDimensions().clevisTotalWidth).toBeCloseTo(32, 6)
})

test("clevishook supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "clevishook_h125mm_w80mm_body20mm_throat30mm_bendr25mm",
  )
  expect(parsed.fn).toBe("clevishook")
  if (parsed.fn !== "clevishook") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(clevisHookModelPropsSchema.parse({})).toBeDefined()
})

test("clevishook rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("clevishook_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("clevishook_w65mm_body30mm_bendr20mm"),
  ).toThrow()
})

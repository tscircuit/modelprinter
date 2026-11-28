import { expect, test } from "bun:test"
import {
  getQuickChangeToolPostDimensions,
  modelDefinitionSchema,
  parseModelString,
  quickChangeToolPostModelPropsSchema,
} from "../src"

test("quickchangetoolpost resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "quickchangetoolpost_basew70mm_based70mm_h70mm_centerbore16mm_dovetailw40mm_dovetailh10mm_dovetailangle60deg_holderw50mm_holderh40mm_holderl70mm",
  )
  expect(parsed).toEqual({
    fn: "quickchangetoolpost",
    baseWidth: 70,
    baseDepth: 70,
    height: 70,
    centerBoreDiameter: 16,
    dovetailWidth: 40,
    dovetailHeight: 10,
    dovetailAngle: 60,
    holderWidth: 50,
    holderHeight: 40,
    holderLength: 70,
  })
  expect(
    getQuickChangeToolPostDimensions().coreWallAroundCenterBore,
  ).toBeCloseTo(27, 6)
})

test("quickchangetoolpost supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "quickchangetoolpost_basew85mm_based85mm_h80mm_centerbore20mm_dovetailw48mm",
  )
  expect(parsed.fn).toBe("quickchangetoolpost")
  if (parsed.fn !== "quickchangetoolpost") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(quickChangeToolPostModelPropsSchema.parse({})).toBeDefined()
})

test("quickchangetoolpost rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("quickchangetoolpost_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("quickchangetoolpost_basew70mm_centerbore68mm"),
  ).toThrow()
})

import { expect, test } from "bun:test"
import {
  getShelfTrussDimensions,
  modelDefinitionSchema,
  parseModelString,
  shelfTrussModelPropsSchema,
} from "../src"

test("shelftruss resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "shelftruss_l900mm_h75mm_wire6mm_webpitch100mm_endtabs2_tabw20mm_tabl30mm_hole6.6mm",
  )
  expect(parsed).toEqual({
    fn: "shelftruss",
    length: 900,
    height: 75,
    wireDiameter: 6,
    webPitch: 100,
    endTabs: 2,
    tabWidth: 20,
    tabLength: 30,
    holeDiameter: 6.6,
  })
  expect(getShelfTrussDimensions().clearWebHeight).toBeCloseTo(63, 6)
})

test("shelftruss supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "shelftruss_l1200mm_h90mm_wire8mm_webpitch120mm",
  )
  expect(parsed.fn).toBe("shelftruss")
  if (parsed.fn !== "shelftruss") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(shelfTrussModelPropsSchema.parse({})).toBeDefined()
})

test("shelftruss rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("shelftruss_spec(legacy)")).toThrow()
  expect(() => parseModelString("shelftruss_h75mm_wire40mm")).toThrow()
})

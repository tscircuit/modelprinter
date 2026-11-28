import { expect, test } from "bun:test"
import {
  getToolmakerViseDimensions,
  modelDefinitionSchema,
  parseModelString,
  toolmakerViseModelPropsSchema,
} from "../src"

test("toolmakervise resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "toolmakervise_jaww50mm_jawh20mm_open60mm_l150mm_w60mm_h40mm_mountgroovew3mm_mountgrooved3mm_mountz10mm",
  )
  expect(parsed).toEqual({
    fn: "toolmakervise",
    jawWidth: 50,
    jawHeight: 20,
    maxOpening: 60,
    length: 150,
    width: 60,
    height: 40,
    mountGrooveWidth: 3,
    mountGrooveDepth: 3,
    mountGrooveZ: 10,
  })
  expect(getToolmakerViseDimensions().baseRailThickness).toBeCloseTo(20, 6)
})

test("toolmakervise supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "toolmakervise_jaww70mm_w75mm_l185mm_open85mm",
  )
  expect(parsed.fn).toBe("toolmakervise")
  if (parsed.fn !== "toolmakervise") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(toolmakerViseModelPropsSchema.parse({})).toBeDefined()
})

test("toolmakervise rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("toolmakervise_spec(legacy)")).toThrow()
  expect(() => parseModelString("toolmakervise_jaww75mm_w60mm")).toThrow()
})

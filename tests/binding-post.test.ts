import { expect, test } from "bun:test"
import {
  bindingPostModelPropsSchema,
  getBindingPostDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("bindingpost resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "bindingpost_od12mm_h25mm_shaft4mm_crosshole2mm_studd4mm_insulatorod10mm_panelmount_knurledcap",
  )
  expect(parsed).toEqual({
    fn: "bindingpost",
    capOuterDiameter: 12,
    abovePanelHeight: 25,
    shaftDiameter: 4,
    crossWireHole: 2,
    panelStudDiameter: 4,
    insulatorDiameter: 10,
    panelMount: true,
    knurledCap: true,
  })
  expect(getBindingPostDimensions().crossHoleSideWall).toBeCloseTo(1, 6)
})

test("bindingpost supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "bindingpost_od15mm_h32mm_shaft5mm_crosshole2.5mm_studd5mm_insulatorod12mm",
  )
  expect(parsed.fn).toBe("bindingpost")
  if (parsed.fn !== "bindingpost") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(bindingPostModelPropsSchema.parse({})).toBeDefined()
})

test("bindingpost rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("bindingpost_spec(legacy)")).toThrow()
  expect(() => parseModelString("bindingpost_shaft4mm_crosshole4mm")).toThrow()
})

import { expect, test } from "bun:test"
import {
  getSerratedLocatorBlockDimensions,
  modelDefinitionSchema,
  parseModelString,
  serratedLocatorBlockModelPropsSchema,
} from "../src"

test("serratedlocatorblock resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "serratedlocatorblock_l50mm_w30mm_h25mm_rackpitch10mm_rackdepth3mm_rackangle60deg_slotw6mm_slotl20mm_steph10mm_stepd10mm",
  )
  expect(parsed).toEqual({
    fn: "serratedlocatorblock",
    length: 50,
    width: 30,
    height: 25,
    rackPitch: 10,
    rackDepth: 3,
    rackAngle: 60,
    slotWidth: 6,
    slotLength: 20,
    stepHeight: 10,
    stepDepth: 10,
  })
  expect(getSerratedLocatorBlockDimensions().lowerDeckHeight).toBeCloseTo(15, 6)
})

test("serratedlocatorblock supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "serratedlocatorblock_l65mm_w36mm_h30mm_slotl26mm",
  )
  expect(parsed.fn).toBe("serratedlocatorblock")
  if (parsed.fn !== "serratedlocatorblock") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(serratedLocatorBlockModelPropsSchema.parse({})).toBeDefined()
})

test("serratedlocatorblock rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("serratedlocatorblock_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("serratedlocatorblock_l50mm_slotl48mm"),
  ).toThrow()
})

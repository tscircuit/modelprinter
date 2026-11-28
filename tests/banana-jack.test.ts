import { expect, test } from "bun:test"
import {
  bananaJackModelPropsSchema,
  getBananaJackDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("bananajack resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "bananajack_id4mm_od8mm_l25mm_threadd8mm_threadpitch0.75mm_panelmount_solderlug_axialentry",
  )
  expect(parsed).toEqual({
    fn: "bananajack",
    boreDiameter: 4,
    headOuterDiameter: 8,
    overallLength: 25,
    mountThreadDiameter: 8,
    threadPitch: 0.75,
    panelMount: true,
    solderLug: true,
    axialEntry: true,
  })
  expect(getBananaJackDimensions().socketWallThickness).toBeCloseTo(2, 6)
})

test("bananajack supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "bananajack_id4mm_od10mm_l30mm_threadd8mm_threadpitch0.75mm",
  )
  expect(parsed.fn).toBe("bananajack")
  if (parsed.fn !== "bananajack") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(bananaJackModelPropsSchema.parse({})).toBeDefined()
})

test("bananajack rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("bananajack_spec(legacy)")).toThrow()
  expect(() => parseModelString("bananajack_id8mm_od8mm")).toThrow()
})

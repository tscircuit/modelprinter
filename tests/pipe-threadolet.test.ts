import { expect, test } from "bun:test"
import {
  getPipeThreadoletDimensions,
  modelDefinitionSchema,
  parseModelString,
  pipeThreadoletModelPropsSchema,
} from "../src"

test("pipethreadolet resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pipethreadolet_pipeod60.3mm_bore11mm_h25mm_basew35mm_basel45mm_saddleboss_femaleoutlet",
  )
  expect(parsed).toEqual({
    fn: "pipethreadolet",
    runPipeOuterDiameter: 60.3,
    outletBore: 11,
    height: 25,
    baseWidth: 35,
    baseLength: 45,
    saddleBoss: true,
    femaleOutlet: true,
  })
  expect(getPipeThreadoletDimensions().runPipeRadius).toBeCloseTo(30.15, 6)
})

test("pipethreadolet supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pipethreadolet_pipeod88.9mm_bore15mm_h32mm_basew44mm_basel56mm",
  )
  expect(parsed.fn).toBe("pipethreadolet")
  if (parsed.fn !== "pipethreadolet") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pipeThreadoletModelPropsSchema.parse({})).toBeDefined()
})

test("pipethreadolet rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("pipethreadolet_spec(legacy)")).toThrow()
  expect(() => parseModelString("pipethreadolet_basew35mm_bore34mm")).toThrow()
})

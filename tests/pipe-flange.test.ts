import { expect, test } from "bun:test"
import {
  getPipeFlangeDimensions,
  modelDefinitionSchema,
  parseModelString,
  pipeFlangeModelPropsSchema,
} from "../src"

test("pipeflange resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "pipeflange_npt0.5in_od95mm_t12mm_boltcirc65mm_holes4_end(female)_face(flat)_holed9mm_bore(onaxis)_profile(roundplate)_threadstandard(asmeb1.20.1)_boltpattern(equallyspaced)",
  )
  expect(parsed).toEqual({
    fn: "pipeflange",
    nominalPipeSize: 12.7,
    outerDiameter: 95,
    flangeThickness: 12,
    boltCircleDiameter: 65,
    holes: 4,
    endConnection: "female",
    sealingFace: "flat",
    boltHoleDiameter: 9,
    boreAlignment: "onaxis",
    plateProfile: "roundplate",
    threadStandard: "asmeb1.20.1",
    boltPattern: "equallyspaced",
  })
  expect(getPipeFlangeDimensions().outerBoltEdgeLigament).toBeCloseTo(10.5, 6)
})

test("pipeflange supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "pipeflange_npt0.75in_od115mm_t14mm_boltcirc82mm_holes4_end(female)_face(raised)_holed11mm_bore(onaxis)_profile(roundplate)_threadstandard(asmeb1.20.1)_boltpattern(equallyspaced)",
  )
  expect(parsed.fn).toBe("pipeflange")
  if (parsed.fn !== "pipeflange") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(pipeFlangeModelPropsSchema.parse({})).toBeDefined()
})

test("pipeflange rejects unknown selectors and invalid geometry", () => {
  expect(() => parseModelString("pipeflange_unknownselector(bad)")).toThrow()
  expect(() =>
    parseModelString("pipeflange_od90mm_boltcirc86mm_holed10mm"),
  ).toThrow()
})

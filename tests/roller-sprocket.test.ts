import { expect, test } from "bun:test"
import {
  getRollerSprocketDimensions,
  modelDefinitionSchema,
  parseModelString,
  rollerSprocketModelPropsSchema,
} from "../src"

test("rollersprocket resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "rollersprocket_teeth16_pitch12.7mm_bore15mm_toothw7.2mm_profile(rollerpocket)_rollerd7.92mm_tipod71.4mm_rootod57.2mm_strands1_mount(keyway)_keyw5mm",
  )
  expect(parsed).toEqual({
    fn: "rollersprocket",
    teeth: 16,
    chainPitch: 12.7,
    boreDiameter: 15,
    toothWorkingWidth: 7.2,
    toothProfile: "rollerpocket",
    rollerDiameter: 7.92,
    tipOuterDiameter: 71.4,
    rootDiameter: 57.2,
    strands: 1,
    mountStyle: "keyway",
    keywayWidth: 5,
  })
  expect(getRollerSprocketDimensions().radialToothHeight).toBeCloseTo(7.1, 6)
})

test("rollersprocket supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "rollersprocket_teeth20_pitch12.7mm_bore18mm_toothw7.2mm_profile(rollerpocket)_rollerd7.92mm_tipod87.5mm_rootod73.3mm_strands1_mount(keyway)_keyw6mm",
  )
  expect(parsed.fn).toBe("rollersprocket")
  if (parsed.fn !== "rollersprocket") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(rollerSprocketModelPropsSchema.parse({})).toBeDefined()
})

test("rollersprocket rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("rollersprocket_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("rollersprocket_tipod60mm_rootod65mm"),
  ).toThrow()
})

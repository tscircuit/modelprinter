import { expect, test } from "bun:test"
import {
  electronicsChassisModelPropsSchema,
  getElectronicsChassisDimensions,
  modelDefinitionSchema,
  parseModelString,
} from "../src"

test("electronicschassis resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "electronicschassis_w220mm_d150mm_h60mm_t2mm_shape(ubottom)_bendr2mm_flange10mm_holes4_hp(200mm,130mm)",
  )
  expect(parsed).toEqual({
    fn: "electronicschassis",
    width: 220,
    depth: 150,
    height: 60,
    sheetThickness: 2,
    chassisShape: "ubottom",
    insideBendRadius: 2,
    topReturnFlangeWidth: 10,
    holes: 4,
    holePitch: [200, 130],
  })
  expect(getElectronicsChassisDimensions().topAccessClearOpening).toBeCloseTo(
    200,
    6,
  )
})

test("electronicschassis supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "electronicschassis_w260mm_d180mm_h75mm_t2mm_shape(ubottom)_bendr2.5mm_flange12mm_holes4_hp(235mm,155mm)",
  )
  expect(parsed.fn).toBe("electronicschassis")
  if (parsed.fn !== "electronicschassis") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(electronicsChassisModelPropsSchema.parse({})).toBeDefined()
})

test("electronicschassis rejects unknown selectors and invalid geometry", () => {
  expect(() =>
    parseModelString("electronicschassis_unknownselector(bad)"),
  ).toThrow()
  expect(() =>
    parseModelString("electronicschassis_w180mm_hp(200mm,130mm)"),
  ).toThrow()
})

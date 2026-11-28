import { expect, test } from "bun:test"
import {
  getWeldonMachineSaddleDimensions,
  modelDefinitionSchema,
  parseModelString,
  weldonMachineSaddleModelPropsSchema,
} from "../src"

test("weldonmachinesaddle resolves canonical roadmap contract parameters", () => {
  const parsed = parseModelString(
    "weldonmachinesaddle_tubeod100mm_wrapangle120deg_w100mm_t6mm_earh50mm_earw30mm_eart10mm_earholes2_hole12.5mm_earpitch130mm_gussett6mm",
  )
  expect(parsed).toEqual({
    fn: "weldonmachinesaddle",
    tubeOuterDiameter: 100,
    wrapAngle: 120,
    axialWidth: 100,
    saddleThickness: 6,
    earHeight: 50,
    earWidth: 30,
    earThickness: 10,
    earHoles: 2,
    holeDiameter: 12.5,
    earPitch: 130,
    gussetThickness: 6,
  })
  expect(getWeldonMachineSaddleDimensions().saddleOuterDiameter).toBeCloseTo(
    112,
    6,
  )
})

test("weldonmachinesaddle supports dimensional overrides and roundtrips through modelDefinitionSchema", () => {
  const parsed = parseModelString(
    "weldonmachinesaddle_tubeod120mm_w120mm_earpitch150mm_earh60mm",
  )
  expect(parsed.fn).toBe("weldonmachinesaddle")
  if (parsed.fn !== "weldonmachinesaddle") return
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(weldonMachineSaddleModelPropsSchema.parse({})).toBeDefined()
})

test("weldonmachinesaddle rejects parenthesized selectors and invalid geometry", () => {
  expect(() => parseModelString("weldonmachinesaddle_spec(legacy)")).toThrow()
  expect(() =>
    parseModelString("weldonmachinesaddle_earw30mm_hole32mm"),
  ).toThrow()
})

import { expect, test } from "bun:test"
import {
  cableLugModelDefinitionSchema,
  cableLugModelPropsSchema,
  getCableLugDimensions,
  modelDefinitionSchema,
  mp,
} from "../src"

const example =
  "cablelug_type(ringcrimp)_barrelid2.8mm_barrelod5mm_barrell11mm_palml14mm_palmw12mm_palmt2mm_hole6.4mm_holeoffset6mm"

const props = {
  ringCrimp: true,
  barrelInsideDiameter: 2.8,
  barrelOutsideDiameter: 5,
  barrelLength: 11,
  palmLength: 14,
  palmWidth: 12,
  palmThickness: 2,
  holeDiameter: 6.4,
  holeOffset: 6,
} as const

test("parses the roadmap ring crimp cable lug through the public registry", () => {
  const parsed = mp.string(example).json()
  if (parsed.fn !== "cablelug") throw new Error("Expected cablelug model")
  expect(parsed).toEqual({ fn: "cablelug", ...props })
  expect(cableLugModelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(modelDefinitionSchema.parse(parsed)).toEqual(parsed)
  expect(mp.getModelNames()).toContain("cablelug")
})

test("resolves mixed units, reordered tokens and the default construction", () => {
  const variant =
    "CABLELUG_HOLEOFFSET0.6CM_HOLE6.4_PALMT.2CM_PALMW12_PALML14_BARRELL11_BARRELOD5_BARRELID2.8"
  expect(mp.string(variant).json()).toEqual(mp.string(example).json())
  expect(
    mp.string(example.replace("type(ringcrimp)", "ringcrimp")).json(),
  ).toEqual(mp.string(example).json())
  expect(
    cableLugModelPropsSchema.parse({ ...props, barrelLength: "1in" })
      .barrelLength,
  ).toBe(25.4)
})

test("locates the mounting hole from the tip and the wire bore from the mounting face", () => {
  const d = getCableLugDimensions(props)
  expect(d.bounds).toEqual([
    [-11, -6, 0],
    [14, 6, 5],
  ])
  expect(d.holeCenterOnMountingFace).toEqual([8, 0, 0])
  expect(d.overallLength).toBe(25)
  expect(d.palmTipRadius).toBe(6)
  expect(d.barrelAxisHeight).toBe(2.5)
  expect(d.barrelWallThickness).toBeCloseTo(1.1)
  expect(
    getCableLugDimensions({ ...props, barrelOutsideDiameter: 16 }).bounds,
  ).toEqual([
    [-11, -8, 0],
    [14, 8, 16],
  ])
})

test("rejects zero wall and mounting holes tangent to either end or side", () => {
  for (const changes of [
    { barrelInsideDiameter: 5 },
    { barrelInsideDiameter: 6 },
    { holeDiameter: 12 },
    { holeOffset: 3.2 },
    { holeDiameter: 4, holeOffset: 12 },
    { palmLength: 5, holeDiameter: 1, holeOffset: 2 },
    { barrelLength: Number.MAX_VALUE, palmLength: Number.MAX_VALUE },
  ]) {
    expect(
      cableLugModelPropsSchema.safeParse({ ...props, ...changes }).success,
    ).toBe(false)
  }
  expect(
    cableLugModelPropsSchema.safeParse({ ...props, holeOffset: 3.21 }).success,
  ).toBe(true)
  expect(() =>
    mp.string(example.replace("barrelid2.8mm", "barrelid5mm")).json(),
  ).toThrow()
})

test("rejects incomplete or ambiguous strings and invalid public props", () => {
  for (const value of [
    example.replace("_barrelod5mm", ""),
    example.replace("barrelod5mm", "barrelod5mmjunk"),
    example.replace("barrelod5mm", "barrelod0mm"),
    example.replace("type(ringcrimp)", "type(forkcrimp)"),
    example + "_ringcrimp",
    example + "_holeoffset2mm",
    example + "_threadm6",
    example.replace("cablelug_", "cablelug2_"),
  ])
    expect(() => mp.string(value).json()).toThrow()
  for (const changes of [
    { holeDiameter: Number.NaN },
    { palmThickness: -1 },
    { barrelLength: "3.4.5mm" },
    { extra: "ignored?" },
    { ringCrimp: false },
  ])
    expect(
      cableLugModelPropsSchema.safeParse({ ...props, ...changes }).success,
    ).toBe(false)
})

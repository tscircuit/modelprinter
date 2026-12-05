import { expect, test } from "bun:test"
import {
  getTSlotWallBracketDimensions,
  type ModelDefinition,
  modelDefinitionSchema,
  mp,
  type TSlotWallBracketModelDefinition,
  tSlotWallBracketDefaults,
  tSlotWallBracketModelDefinitionSchema,
  tSlotWallBracketModelPropsSchema,
} from "../src"
import { ModelRegistry } from "../src/model-registry"
import { register } from "../src/models/tslotwallbracket/register"
import { parseModelStringParams } from "../src/parse-model-string"

test("tslotwallbracket default and flag strings resolve to the complete contract", () => {
  const expected: TSlotWallBracketModelDefinition = {
    fn: "tslotwallbracket",
    ...tSlotWallBracketDefaults,
    holePitch: [24, 50],
  }
  for (const source of [
    "tslotwallbracket",
    "tslotwallbracket_w40mm_d50mm_h80mm_t5mm_zoffset_holes4_hole6mm_hp(24mm,50mm)",
    "TSLOTWALLBRACKET_WIDTH4CM_DEPTH5CM_HEIGHT8CM_THICKNESS5MM_ZOFFSET_HOLECOUNT4_HOLEDIAMETER6MM_HOLEPITCH(2.4CM,5CM)",
  ]) {
    const definition = mp.string(source).json()
    if (definition.fn !== "tslotwallbracket") {
      throw new Error("Expected tslotwallbracket")
    }
    expect(definition).toEqual(expected)
    expect(tSlotWallBracketModelDefinitionSchema.parse(definition)).toEqual(
      definition,
    )
    expect(modelDefinitionSchema.parse(definition)).toEqual(definition)
  }
  expect(mp.getModelNames()).toContain("tslotwallbracket")
  const registry = new ModelRegistry()
  register(registry)
  expect(registry.parse(parseModelStringParams("tslotwallbracket"))).toEqual(
    expected,
  )
  const typed: ModelDefinition = tSlotWallBracketModelDefinitionSchema.parse({
    fn: "tslotwallbracket",
  })
  if (typed.fn !== "tslotwallbracket") throw new Error("Expected bracket")
  expect(typed.zOffset).toBe(true)
})

test("tslotwallbracket converts lengths and preserves tuple/schema roundtrips", () => {
  const definition = mp
    .string(
      "tslotwallbracket_w2in_d2in_h3.5in_t0.2in_zoffset_holes4_holed0.25in_hp(1in,2in)",
    )
    .json()
  if (definition.fn !== "tslotwallbracket") {
    throw new Error("Expected tslotwallbracket")
  }
  expect(definition.width).toBeCloseTo(50.8)
  expect(definition.depth).toBeCloseTo(50.8)
  expect(definition.height).toBeCloseTo(88.9)
  expect(definition.thickness).toBeCloseTo(5.08)
  expect(definition.holeDiameter).toBeCloseTo(6.35)
  expect(definition.holePitch[0]).toBeCloseTo(25.4)
  expect(definition.holePitch[1]).toBeCloseTo(50.8)
  const { fn, ...props } = definition
  expect(tSlotWallBracketModelPropsSchema.parse(props)).toEqual(props)
})

test("tslotwallbracket fixes Z-offset web, parallel faces, and four mounting holes", () => {
  const d = getTSlotWallBracketDimensions()
  expect(d.size).toEqual([40, 50, 80])
  expect(d.bottomZ).toBe(0)
  expect(d.topZ).toBe(80)
  expect(d.webBottomZ).toBe(37.5)
  expect(d.webTopZ).toBe(42.5)
  expect(d.lowerHoleZ).toBe(15)
  expect(d.upperHoleZ).toBe(65)
  expect(d.rearFaceY).toBe(-25)
  expect(d.frontFaceY).toBe(25)
  expect(d.mountingHoles).toHaveLength(4)
  expect(d.mountingHoles[0]).toEqual({
    flange: "lower",
    center: { x: -12, y: -25, z: 15 },
    direction: { x: 0, y: 1, z: 0 },
    diameter: 6,
    depth: 5,
  })
  expect(d.mountingHoles[3]).toEqual({
    flange: "upper",
    center: { x: 12, y: 25, z: 65 },
    direction: { x: 0, y: -1, z: 0 },
    diameter: 6,
    depth: 5,
  })
})

import { expect, test } from "bun:test"
import {
  type BatteryBoxModelDefinition,
  batteryBoxDefaults,
  batteryBoxModelDefinitionSchema,
  batteryBoxModelPropsSchema,
  getBatteryBoxDimensions,
  type ModelDefinition,
  modelDefinitionSchema,
  mp,
} from "../src"
import { ModelRegistry } from "../src/model-registry"
import { register } from "../src/models/batterybox/register"
import { parseModelStringParams } from "../src/parse-model-string"

test("batterybox default and flag strings resolve to the complete contract", () => {
  const expected: BatteryBoxModelDefinition = {
    fn: "batterybox",
    ...batteryBoxDefaults,
  }
  for (const source of [
    "batterybox",
    "batterybox_w80mm_d45mm_h25mm_wall2mm_aaparallel2_cellod14.5mm_celll50.5mm_slidinglid_mounts2_hole3mm_hp68mm",
    "BATTERYBOX_WIDTH8CM_DEPTH4.5CM_HEIGHT2.5CM_WALLTHICKNESS2MM_AAPARALLEL2_CELLDIAMETER14.5MM_CELLLENGTH50.5MM_SLIDINGLID_MOUNTCOUNT2_HOLEDIAMETER3MM_HOLEPITCH6.8CM",
  ]) {
    const definition = mp.string(source).json()
    if (definition.fn !== "batterybox") throw new Error("Expected batterybox")
    expect(definition).toEqual(expected)
    expect(batteryBoxModelDefinitionSchema.parse(definition)).toEqual(
      definition,
    )
    expect(modelDefinitionSchema.parse(definition)).toEqual(definition)
  }
  expect(mp.getModelNames()).toContain("batterybox")
  expect(mp.string("batterybox_w80mm").params()).toMatchObject({
    fn: "batterybox",
    w: "80mm",
    string: "batterybox_w80mm",
  })
  const registry = new ModelRegistry()
  register(registry)
  expect(registry.parse(parseModelStringParams("batterybox"))).toEqual(expected)
  const typed: ModelDefinition = batteryBoxModelDefinitionSchema.parse({
    fn: "batterybox",
  })
  if (typed.fn !== "batterybox") throw new Error("Expected batterybox")
  const narrowed: BatteryBoxModelDefinition = typed
  expect(narrowed.aaParallelTwo).toBe(true)
  expect(narrowed.slidingLid).toBe(true)
})

test("batterybox converts all lengths and preserves schema roundtrips", () => {
  const definition = mp
    .string(
      "batterybox_w3.5in_d1.8in_h1in_wall0.08in_aaparallel2_cellod0.57in_celll2in_slidinglid_mounts2_holed0.125in_hp2.8in",
    )
    .json()
  if (definition.fn !== "batterybox") throw new Error("Expected batterybox")
  const expectedLengths = {
    width: 88.9,
    depth: 45.72,
    height: 25.4,
    wallThickness: 2.032,
    cellDiameter: 14.478,
    cellLength: 50.8,
    holeDiameter: 3.175,
    holePitch: 71.12,
  }
  for (const [key, value] of Object.entries(expectedLengths)) {
    expect(definition[key as keyof typeof expectedLengths]).toBeCloseTo(value)
  }
  const { fn, ...props } = definition
  expect(batteryBoxModelPropsSchema.parse(props)).toEqual(props)
  expect(batteryBoxModelDefinitionSchema.parse({ fn, ...props })).toEqual(
    definition,
  )
  for (const [unit, value] of [
    ["mm", 80],
    ["cm", 8],
    ["m", 0.08],
    ["in", 80 / 25.4],
    ["inch", 80 / 25.4],
    ["mil", 80 / 0.0254],
    ["ft", 80 / 304.8],
    ["feet", 80 / 304.8],
  ] as const) {
    expect(
      batteryBoxModelPropsSchema.parse({ width: `${value}${unit}` }).width,
    ).toBeCloseTo(80)
  }
})

test("batterybox fixes cradle axes, lid plane and symmetric mounting holes", () => {
  const d = getBatteryBoxDimensions()
  expect(d.size).toEqual([80, 45, 25])
  expect(d.bottomZ).toBe(0)
  expect(d.topZ).toBe(25)
  expect(d.compartmentWidth).toBe(54.5)
  expect(d.cradlePitch).toBe(16.5)
  expect(d.cradleCenterZ).toBe(9.25)
  expect(d.lidBottomZ).toBe(23)
  expect(d.cradles).toEqual([
    { y: -8.25, z: 9.25, diameter: 14.5, length: 50.5 },
    { y: 8.25, z: 9.25, diameter: 14.5, length: 50.5 },
  ])
  expect(d.mountingHoles).toEqual([
    { x: -34, y: 0, z: 0, diameter: 3, depth: 2 },
    { x: 34, y: 0, z: 0, diameter: 3, depth: 2 },
  ])
})

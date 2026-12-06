import { expect, test } from "bun:test"
import {
  getTaperedRollerBearingDimensions,
  type ModelDefinition,
  modelDefinitionSchema,
  mp,
  type TaperedRollerBearingModelDefinition,
  taperedRollerBearingDefaults,
  taperedRollerBearingModelDefinitionSchema,
  taperedRollerBearingModelPropsSchema,
} from "../src"
import { ModelRegistry } from "../src/model-registry"
import { register } from "../src/models/taperedrollerbearing/register"
import { parseModelStringParams } from "../src/parse-model-string"

test("taperedrollerbearing default and flag strings resolve to the complete contract", () => {
  const expected: TaperedRollerBearingModelDefinition = {
    fn: "taperedrollerbearing",
    ...taperedRollerBearingDefaults,
  }
  for (const source of [
    "taperedrollerbearing",
    "taperedrollerbearing_id25mm_od52mm_w16mm_rows1_contactangle15deg_separable",
    "TAPEREDROLLERBEARING_INNERDIAMETER2.5CM_OUTERDIAMETER5.2CM_WIDTH1.6CM_ROWCOUNT1_CONTACTANGLE15_SEPARABLE",
  ]) {
    const definition = mp.string(source).json()
    if (definition.fn !== "taperedrollerbearing") {
      throw new Error("Expected taperedrollerbearing")
    }
    expect(definition).toEqual(expected)
    expect(taperedRollerBearingModelDefinitionSchema.parse(definition)).toEqual(
      definition,
    )
    expect(modelDefinitionSchema.parse(definition)).toEqual(definition)
  }
  expect(mp.getModelNames()).toContain("taperedrollerbearing")
  const registry = new ModelRegistry()
  register(registry)
  expect(
    registry.parse(parseModelStringParams("taperedrollerbearing")),
  ).toEqual(expected)
  const typed: ModelDefinition =
    taperedRollerBearingModelDefinitionSchema.parse({
      fn: "taperedrollerbearing",
    })
  if (typed.fn !== "taperedrollerbearing") throw new Error("Expected bearing")
  expect(typed.separable).toBe(true)
})

test("taperedrollerbearing converts units and computes pitch, taper, and roller count", () => {
  const definition = mp
    .string(
      "taperedrollerbearing_id1in_od2.2in_w0.65in_rows1_contactangle20deg_separable",
    )
    .json()
  if (definition.fn !== "taperedrollerbearing") {
    throw new Error("Expected taperedrollerbearing")
  }
  expect(definition.innerDiameter).toBeCloseTo(25.4)
  expect(definition.outerDiameter).toBeCloseTo(55.88)
  expect(definition.width).toBeCloseTo(16.51)
  expect(definition.contactAngle).toBe(20)
  const { fn, ...props } = definition
  expect(taperedRollerBearingModelPropsSchema.parse(props)).toEqual(props)

  const dims = getTaperedRollerBearingDimensions()
  expect(dims.size).toEqual([52, 52, 16])
  expect(dims.innerRadius).toBe(12.5)
  expect(dims.outerRadius).toBe(26)
  expect(dims.radialSection).toBe(13.5)
  expect(dims.pitchRadius).toBe(19.25)
  expect(dims.rollerCount).toBeGreaterThanOrEqual(8)
})

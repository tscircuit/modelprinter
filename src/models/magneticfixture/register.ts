import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseMagneticFixtureModelString } from "./parse-model-string"
import { magneticFixtureModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "magneticfixture",
  schema: magneticFixtureModelDefinitionSchema,
  parse: parseMagneticFixtureModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseModularFixtureRailModelString } from "./parse-model-string"
import { modularFixtureRailModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "modularfixturerail",
  schema: modularFixtureRailModelDefinitionSchema,
  parse: parseModularFixtureRailModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

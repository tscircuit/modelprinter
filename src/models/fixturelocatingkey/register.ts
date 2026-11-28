import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseFixtureLocatingKeyModelString } from "./parse-model-string"
import { fixtureLocatingKeyModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "fixturelocatingkey",
  schema: fixtureLocatingKeyModelDefinitionSchema,
  parse: parseFixtureLocatingKeyModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

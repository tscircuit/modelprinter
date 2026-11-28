import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseFixtureLocatingSocketModelString } from "./parse-model-string"
import { fixtureLocatingSocketModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "fixturelocatingsocket",
  schema: fixtureLocatingSocketModelDefinitionSchema,
  parse: parseFixtureLocatingSocketModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

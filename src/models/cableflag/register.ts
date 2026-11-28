import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCableFlagModelString } from "./parse-model-string"
import { cableFlagModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "cableflag",
  schema: cableFlagModelDefinitionSchema,
  parse: parseCableFlagModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

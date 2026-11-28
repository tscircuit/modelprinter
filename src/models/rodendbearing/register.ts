import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRodEndBearingModelString } from "./parse-model-string"
import { rodEndBearingModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rodendbearing",
  schema: rodEndBearingModelDefinitionSchema,
  parse: parseRodEndBearingModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

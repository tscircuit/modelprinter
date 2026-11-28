import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRollerChainModelString } from "./parse-model-string"
import { rollerChainModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rollerchain",
  schema: rollerChainModelDefinitionSchema,
  parse: parseRollerChainModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

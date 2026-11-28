import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRectRoundTransitionModelString } from "./parse-model-string"
import { rectRoundTransitionModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rectroundtransition",
  schema: rectRoundTransitionModelDefinitionSchema,
  parse: parseRectRoundTransitionModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

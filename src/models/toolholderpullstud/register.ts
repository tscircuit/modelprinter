import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseToolholderPullStudModelString } from "./parse-model-string"
import { toolholderPullStudModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "toolholderpullstud",
  schema: toolholderPullStudModelDefinitionSchema,
  parse: parseToolholderPullStudModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

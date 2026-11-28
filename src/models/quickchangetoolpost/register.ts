import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseQuickChangeToolPostModelString } from "./parse-model-string"
import { quickChangeToolPostModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "quickchangetoolpost",
  schema: quickChangeToolPostModelDefinitionSchema,
  parse: parseQuickChangeToolPostModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

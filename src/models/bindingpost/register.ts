import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBindingPostModelString } from "./parse-model-string"
import { bindingPostModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "bindingpost",
  schema: bindingPostModelDefinitionSchema,
  parse: parseBindingPostModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

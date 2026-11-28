import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseGrabChainHookModelString } from "./parse-model-string"
import { grabChainHookModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "grabchainhook",
  schema: grabChainHookModelDefinitionSchema,
  parse: parseGrabChainHookModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

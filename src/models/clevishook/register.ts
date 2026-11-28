import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseClevisHookModelString } from "./parse-model-string"
import { clevisHookModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "clevishook",
  schema: clevisHookModelDefinitionSchema,
  parse: parseClevisHookModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

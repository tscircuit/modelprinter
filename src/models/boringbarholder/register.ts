import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBoringBarHolderModelString } from "./parse-model-string"
import { boringBarHolderModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "boringbarholder",
  schema: boringBarHolderModelDefinitionSchema,
  parse: parseBoringBarHolderModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

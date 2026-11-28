import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseToolmakerViseModelString } from "./parse-model-string"
import { toolmakerViseModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "toolmakervise",
  schema: toolmakerViseModelDefinitionSchema,
  parse: parseToolmakerViseModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

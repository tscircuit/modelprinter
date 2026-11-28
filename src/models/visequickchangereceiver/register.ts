import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseViseQuickChangeReceiverModelString } from "./parse-model-string"
import { viseQuickChangeReceiverModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "visequickchangereceiver",
  schema: viseQuickChangeReceiverModelDefinitionSchema,
  parse: parseViseQuickChangeReceiverModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

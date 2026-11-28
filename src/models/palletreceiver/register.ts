import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePalletReceiverModelString } from "./parse-model-string"
import { palletReceiverModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "palletreceiver",
  schema: palletReceiverModelDefinitionSchema,
  parse: parsePalletReceiverModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

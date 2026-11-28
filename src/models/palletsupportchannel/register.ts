import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePalletSupportChannelModelString } from "./parse-model-string"
import { palletSupportChannelModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "palletsupportchannel",
  schema: palletSupportChannelModelDefinitionSchema,
  parse: parsePalletSupportChannelModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

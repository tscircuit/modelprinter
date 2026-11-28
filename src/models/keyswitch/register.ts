import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseKeySwitchModelString } from "./parse-model-string"
import { keySwitchModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "keyswitch",
  schema: keySwitchModelDefinitionSchema,
  parse: parseKeySwitchModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSlottedLockNutModelString } from "./parse-model-string"
import { slottedLockNutModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "slottedlocknut",
  schema: slottedLockNutModelDefinitionSchema,
  parse: parseSlottedLockNutModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

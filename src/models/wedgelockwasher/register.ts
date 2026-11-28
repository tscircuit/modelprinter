import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseWedgeLockWasherModelString } from "./parse-model-string"
import { wedgeLockWasherModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "wedgelockwasher",
  schema: wedgeLockWasherModelDefinitionSchema,
  parse: parseWedgeLockWasherModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseTSlotParallelJoinerModelString } from "./parse-model-string"
import { tSlotParallelJoinerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "tslotparalleljoiner",
  schema: tSlotParallelJoinerModelDefinitionSchema,
  parse: parseTSlotParallelJoinerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

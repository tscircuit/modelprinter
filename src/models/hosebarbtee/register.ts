import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHoseBarbTeeModelString } from "./parse-model-string"
import { hoseBarbTeeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "hosebarbtee",
  schema: hoseBarbTeeModelDefinitionSchema,
  parse: parseHoseBarbTeeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

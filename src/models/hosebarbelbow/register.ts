import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHoseBarbElbowModelString } from "./parse-model-string"
import { hoseBarbElbowModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "hosebarbelbow",
  schema: hoseBarbElbowModelDefinitionSchema,
  parse: parseHoseBarbElbowModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

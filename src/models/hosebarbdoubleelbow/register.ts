import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHoseBarbDoubleElbowModelString } from "./parse-model-string"
import { hoseBarbDoubleElbowModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "hosebarbdoubleelbow",
  schema: hoseBarbDoubleElbowModelDefinitionSchema,
  parse: parseHoseBarbDoubleElbowModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCoaxConnectorModelString } from "./parse-model-string"
import { coaxConnectorModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "coaxconnector",
  schema: coaxConnectorModelDefinitionSchema,
  parse: parseCoaxConnectorModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

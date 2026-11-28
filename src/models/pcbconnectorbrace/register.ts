import { defineModel, type ModelRegistry } from "../../model-registry"
import { parsePcbConnectorBraceModelString } from "./parse-model-string"
import { pcbConnectorBraceModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "pcbconnectorbrace",
  schema: pcbConnectorBraceModelDefinitionSchema,
  parse: parsePcbConnectorBraceModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

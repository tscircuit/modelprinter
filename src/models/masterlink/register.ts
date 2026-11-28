import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseMasterLinkModelString } from "./parse-model-string"
import { masterLinkModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "masterlink",
  schema: masterLinkModelDefinitionSchema,
  parse: parseMasterLinkModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

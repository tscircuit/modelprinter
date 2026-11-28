import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSanitaryBlankCapModelString } from "./parse-model-string"
import { sanitaryBlankCapModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "sanitaryblankcap",
  schema: sanitaryBlankCapModelDefinitionSchema,
  parse: parseSanitaryBlankCapModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseQuillHousingModelString } from "./parse-model-string"
import { quillHousingModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "quillhousing",
  schema: quillHousingModelDefinitionSchema,
  parse: parseQuillHousingModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

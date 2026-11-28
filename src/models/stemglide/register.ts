import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseStemGlideModelString } from "./parse-model-string"
import { stemGlideModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "stemglide",
  schema: stemGlideModelDefinitionSchema,
  parse: parseStemGlideModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

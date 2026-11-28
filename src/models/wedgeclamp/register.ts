import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseWedgeClampModelString } from "./parse-model-string"
import { wedgeClampModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "wedgeclamp",
  schema: wedgeClampModelDefinitionSchema,
  parse: parseWedgeClampModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

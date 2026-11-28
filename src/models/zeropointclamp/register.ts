import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseZeroPointClampModelString } from "./parse-model-string"
import { zeroPointClampModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "zeropointclamp",
  schema: zeroPointClampModelDefinitionSchema,
  parse: parseZeroPointClampModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

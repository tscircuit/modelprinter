import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseJibCranePivotMountModelString } from "./parse-model-string"
import { jibCranePivotMountModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "jibcranepivotmount",
  schema: jibCranePivotMountModelDefinitionSchema,
  parse: parseJibCranePivotMountModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

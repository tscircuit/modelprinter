import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseFestoonEndClampModelString } from "./parse-model-string"
import { festoonEndClampModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "festoonendclamp",
  schema: festoonEndClampModelDefinitionSchema,
  parse: parseFestoonEndClampModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

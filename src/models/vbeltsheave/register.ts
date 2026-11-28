import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseVBeltSheaveModelString } from "./parse-model-string"
import { vBeltSheaveModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "vbeltsheave",
  schema: vBeltSheaveModelDefinitionSchema,
  parse: parseVBeltSheaveModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

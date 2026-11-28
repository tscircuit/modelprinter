import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseMoldMountingClampModelString } from "./parse-model-string"
import { moldMountingClampModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "moldmountingclamp",
  schema: moldMountingClampModelDefinitionSchema,
  parse: parseMoldMountingClampModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

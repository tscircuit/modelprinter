import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseHandwheelModelString } from "./parse-model-string"
import { handwheelModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "handwheel",
  schema: handwheelModelDefinitionSchema,
  parse: parseHandwheelModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

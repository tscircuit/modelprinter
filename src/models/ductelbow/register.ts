import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseDuctElbowModelString } from "./parse-model-string"
import { ductElbowModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ductelbow",
  schema: ductElbowModelDefinitionSchema,
  parse: parseDuctElbowModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

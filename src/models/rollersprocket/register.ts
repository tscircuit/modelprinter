import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRollerSprocketModelString } from "./parse-model-string"
import { rollerSprocketModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rollersprocket",
  schema: rollerSprocketModelDefinitionSchema,
  parse: parseRollerSprocketModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

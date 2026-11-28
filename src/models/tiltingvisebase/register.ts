import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseTiltingViseBaseModelString } from "./parse-model-string"
import { tiltingViseBaseModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "tiltingvisebase",
  schema: tiltingViseBaseModelDefinitionSchema,
  parse: parseTiltingViseBaseModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

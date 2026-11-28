import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseBallValveModelString } from "./parse-model-string"
import { ballValveModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "ballvalve",
  schema: ballValveModelDefinitionSchema,
  parse: parseBallValveModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

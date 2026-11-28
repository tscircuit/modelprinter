import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSquareTubeModelString } from "./parse-model-string"
import { squareTubeModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "squaretube",
  schema: squareTubeModelDefinitionSchema,
  parse: parseSquareTubeModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

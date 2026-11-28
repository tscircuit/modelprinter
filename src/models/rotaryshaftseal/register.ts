import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRotaryShaftSealModelString } from "./parse-model-string"
import { rotaryShaftSealModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rotaryshaftseal",
  schema: rotaryShaftSealModelDefinitionSchema,
  parse: parseRotaryShaftSealModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

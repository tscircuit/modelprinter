import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRotaryToolMandrelModelString } from "./parse-model-string"
import { rotaryToolMandrelModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "rotarytoolmandrel",
  schema: rotaryToolMandrelModelDefinitionSchema,
  parse: parseRotaryToolMandrelModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

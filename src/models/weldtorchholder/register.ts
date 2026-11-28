import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseWeldTorchHolderModelString } from "./parse-model-string"
import { weldTorchHolderModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "weldtorchholder",
  schema: weldTorchHolderModelDefinitionSchema,
  parse: parseWeldTorchHolderModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

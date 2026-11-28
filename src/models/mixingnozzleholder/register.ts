import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseMixingNozzleHolderModelString } from "./parse-model-string"
import { mixingNozzleHolderModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "mixingnozzleholder",
  schema: mixingNozzleHolderModelDefinitionSchema,
  parse: parseMixingNozzleHolderModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

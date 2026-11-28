import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseFlangeHydraulicAdapterModelString } from "./parse-model-string"
import { flangeHydraulicAdapterModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "flangehydraulicadapter",
  schema: flangeHydraulicAdapterModelDefinitionSchema,
  parse: parseFlangeHydraulicAdapterModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

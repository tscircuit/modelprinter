import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseSlatwallPanelModelString } from "./parse-model-string"
import { slatwallPanelModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "slatwallpanel",
  schema: slatwallPanelModelDefinitionSchema,
  parse: parseSlatwallPanelModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

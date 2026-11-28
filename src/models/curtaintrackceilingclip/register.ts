import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCurtainTrackCeilingClipModelString } from "./parse-model-string"
import { curtainTrackCeilingClipModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "curtaintrackceilingclip",
  schema: curtainTrackCeilingClipModelDefinitionSchema,
  parse: parseCurtainTrackCeilingClipModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

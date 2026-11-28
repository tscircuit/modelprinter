import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCurtainTrackSpliceModelString } from "./parse-model-string"
import { curtainTrackSpliceModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "curtaintracksplice",
  schema: curtainTrackSpliceModelDefinitionSchema,
  parse: parseCurtainTrackSpliceModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

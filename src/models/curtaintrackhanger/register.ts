import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseCurtainTrackHangerModelString } from "./parse-model-string"
import { curtainTrackHangerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "curtaintrackhanger",
  schema: curtainTrackHangerModelDefinitionSchema,
  parse: parseCurtainTrackHangerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

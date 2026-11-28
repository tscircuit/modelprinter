import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseToolChangeGripperModelString } from "./parse-model-string"
import { toolChangeGripperModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "toolchangegripper",
  schema: toolChangeGripperModelDefinitionSchema,
  parse: parseToolChangeGripperModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

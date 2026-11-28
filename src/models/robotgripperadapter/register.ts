import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRobotGripperAdapterModelString } from "./parse-model-string"
import { robotGripperAdapterModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "robotgripperadapter",
  schema: robotGripperAdapterModelDefinitionSchema,
  parse: parseRobotGripperAdapterModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

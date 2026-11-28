import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseRobotToolChangerModelString } from "./parse-model-string"
import { robotToolChangerModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "robottoolchanger",
  schema: robotToolChangerModelDefinitionSchema,
  parse: parseRobotToolChangerModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

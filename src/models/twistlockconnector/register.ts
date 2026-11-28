import { defineModel, type ModelRegistry } from "../../model-registry"
import { parseTwistLockConnectorModelString } from "./parse-model-string"
import { twistLockConnectorModelDefinitionSchema } from "./schema"

export const model = defineModel({
  name: "twistlockconnector",
  schema: twistLockConnectorModelDefinitionSchema,
  parse: parseTwistLockConnectorModelString,
})

export function register(registry: ModelRegistry): void {
  registry.register(model)
}

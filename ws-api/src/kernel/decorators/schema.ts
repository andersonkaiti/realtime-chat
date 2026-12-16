import type { Controller } from '@application/contracts/controller'
import type z from 'zod'

const METADATA_KEY_SCHEMA = 'custom:schema'

export function Schema(schema: z.ZodType): ClassDecorator {
  return (target) => {
    Reflect.defineMetadata(METADATA_KEY_SCHEMA, schema, target)
  }
}

export function getSchema(
  target: object,
): z.ZodType<Controller.Request['body']> | undefined {
  return Reflect.getMetadata(METADATA_KEY_SCHEMA, target)
}

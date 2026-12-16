import '@infra/gateways/api-gateway.gateway'
import '@infra/repositories/connections.repository'

import { Registry } from './registry'

export const container = Registry.getInstance()

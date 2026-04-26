export type Subscription = {
  userId: string
  activeUntil: Date
  deviceLimit: number
  usedTrafficGb: number
  trafficLimitGb: number
}

export type AccessDecision = {
  allowed: boolean
  reason?: "expired" | "device_limit_reached" | "traffic_limit_reached"
}

export function canRegisterDevice(
  subscription: Subscription,
  currentDeviceCount: number,
  now = new Date(),
): AccessDecision {
  if (subscription.activeUntil.getTime() <= now.getTime()) {
    return { allowed: false, reason: "expired" }
  }

  if (currentDeviceCount >= subscription.deviceLimit) {
    return { allowed: false, reason: "device_limit_reached" }
  }

  if (subscription.usedTrafficGb >= subscription.trafficLimitGb) {
    return { allowed: false, reason: "traffic_limit_reached" }
  }

  return { allowed: true }
}

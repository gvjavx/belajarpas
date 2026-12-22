// Simulation only: nothing leaves the browser. Swap the body for a real pixel/analytics call later.
export function trackEvent(eventName: string, payload?: object): void {
  console.log('[Tracking]', eventName, payload)
}

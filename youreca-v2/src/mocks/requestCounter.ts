const callsByEndpoint = new Map<string, number>();
let totalCalls = 0;

export function logMockRequest(endpoint: string) {
  const endpointCalls = (callsByEndpoint.get(endpoint) ?? 0) + 1;
  callsByEndpoint.set(endpoint, endpointCalls);
  totalCalls += 1;

  console.info(`[MSW API] ${endpoint} #${endpointCalls} (전체 ${totalCalls}회)`);
}

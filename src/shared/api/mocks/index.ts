let mockingEnabled = false;

export async function enableMocking() {
  if (import.meta.env.PROD || mockingEnabled) return;

  mockingEnabled = true;
  const { worker } = await import("@/shared/api/mocks/browser");
  return worker.start({ onUnhandledRequest: "bypass" });
}

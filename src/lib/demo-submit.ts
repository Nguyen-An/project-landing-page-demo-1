export async function demoSubmit(delay = 650) {
  await new Promise((resolve) => setTimeout(resolve, delay));
  return { success: true } as const;
}

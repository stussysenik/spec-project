export function getRuntimeConfig() {
  return {
    port: Number(Bun.env.PORT ?? 8787),
    nimApiKey: Bun.env.NVIDIA_NIM_API_KEY ?? '',
    nimBaseUrl: Bun.env.NVIDIA_NIM_BASE_URL ?? 'https://integrate.api.nvidia.com/v1',
    nimModel: Bun.env.NVIDIA_NIM_EMBEDDING_MODEL ?? 'nvidia/nv-embedqa-e5-v5',
  }
}

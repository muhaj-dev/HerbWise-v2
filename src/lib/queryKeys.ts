export const queryKeys = {
  diseases: {
    all: ["diseases"] as const,
    lists: () => [...queryKeys.diseases.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.diseases.lists(), filters] as const,
    details: () => [...queryKeys.diseases.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.diseases.details(), id] as const,
  },
  remedies: {
    all: ["remedies"] as const,
    lists: () => [...queryKeys.remedies.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.remedies.lists(), filters] as const,
    details: () => [...queryKeys.remedies.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.remedies.details(), id] as const,
  },
  users: {
    all: ["users"] as const,
    lists: () => [...queryKeys.users.all, "list"] as const,
    list: (filters?: Record<string, unknown>) =>
      [...queryKeys.users.lists(), filters] as const,
    details: () => [...queryKeys.users.all, "detail"] as const,
    detail: (id: string) => [...queryKeys.users.details(), id] as const,
  },
  activity: {
    all: ["activity"] as const,
    lists: () => [...queryKeys.activity.all, "list"] as const,
    list: (limit?: number) =>
      [...queryKeys.activity.lists(), { limit }] as const,
  },
  settings: {
    all: ["settings"] as const,
    detail: (key: string) => [...queryKeys.settings.all, key] as const,
  },
  stats: {
    all: ["stats"] as const,
    dashboard: () => [...queryKeys.stats.all, "dashboard"] as const,
  },
  newsletter: {
    all: ["newsletter"] as const,
  },
};

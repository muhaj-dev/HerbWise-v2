"use client";
// Client Component: provides TanStack Query hooks for client-side data fetching

import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { createClient } from "@/lib/supabase/client";
import { queryKeys } from "@/lib/queryKeys";
import type { Disease, Remedy, ActivityLog } from "@/types/supabase";

const supabase = createClient();

// ─── DISEASES ───────────────────────────────────────────────

export function useDiseases(filters?: { category?: string; search?: string }) {
  return useQuery({
    queryKey: queryKeys.diseases.list(filters),
    queryFn: async () => {
      let query = (supabase as any).from("diseases").select("*").eq("is_visible", true).order("name");
      if (filters?.category) query = query.eq("category", filters.category);
      if (filters?.search) query = query.ilike("name", `%${filters.search}%`);
      const { data, error } = await query;
      if (error) throw error;
      return data as Disease[];
    },
  });
}

export function useDisease(id: string) {
  return useQuery({
    queryKey: queryKeys.diseases.detail(id),
    queryFn: async () => {
      const { data, error } = await (supabase as any).from("diseases")
        .select("*, disease_remedies(*, remedies(*))")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });
}

export function useCreateDisease() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (disease: Partial<Disease>) => {
      const { data, error } = await (supabase as any).from("diseases").insert(disease).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.diseases.all });
    },
  });
}

export function useUpdateDisease() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Disease> & { id: string }) => {
      const { data, error } = await (supabase as any).from("diseases").update(updates).eq("id", id).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: queryKeys.diseases.detail(vars.id) });
      qc.invalidateQueries({ queryKey: queryKeys.diseases.lists() });
    },
  });
}

export function useDeleteDisease() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await (supabase as any).from("diseases").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.diseases.all });
    },
  });
}

// ─── REMEDIES ───────────────────────────────────────────────

export function useRemedies(filters?: { category?: string; search?: string }) {
  return useQuery({
    queryKey: queryKeys.remedies.list(filters),
    queryFn: async () => {
      let query = (supabase as any).from("remedies").select("*").eq("is_visible", true).order("name");
      if (filters?.category) query = query.eq("category", filters.category);
      if (filters?.search) query = query.ilike("name", `%${filters.search}%`);
      const { data, error } = await query;
      if (error) throw error;
      return data as Remedy[];
    },
  });
}

export function useRemedy(id: string) {
  return useQuery({
    queryKey: queryKeys.remedies.detail(id),
    queryFn: async () => {
      const { data, error } = await (supabase as any).from("remedies")
        .select("*, disease_remedies(*, diseases(*))")
        .eq("id", id)
        .single();
      if (error) throw error;
      return data;
    },
    enabled: !!id,
  });
}

export function useCreateRemedy() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (remedy: Partial<Remedy>) => {
      const { data, error } = await (supabase as any).from("remedies").insert(remedy).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.remedies.all });
    },
  });
}

export function useUpdateRemedy() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async ({ id, ...updates }: Partial<Remedy> & { id: string }) => {
      const { data, error } = await (supabase as any).from("remedies").update(updates).eq("id", id).select().single();
      if (error) throw error;
      return data;
    },
    onSuccess: (_, vars) => {
      qc.invalidateQueries({ queryKey: queryKeys.remedies.detail(vars.id) });
      qc.invalidateQueries({ queryKey: queryKeys.remedies.lists() });
    },
  });
}

export function useDeleteRemedy() {
  const qc = useQueryClient();
  return useMutation({
    mutationFn: async (id: string) => {
      const { error } = await (supabase as any).from("remedies").delete().eq("id", id);
      if (error) throw error;
    },
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: queryKeys.remedies.all });
    },
  });
}

// ─── ACTIVITY LOG ───────────────────────────────────────────

export function useActivityLog(limit = 10) {
  return useQuery({
    queryKey: queryKeys.activity.list(limit),
    queryFn: async () => {
      const { data, error } = await (supabase as any).from("activity_log")
        .select("*")
        .order("created_at", { ascending: false })
        .limit(limit);
      if (error) throw error;
      return data as ActivityLog[];
    },
  });
}

// ─── DASHBOARD STATS ────────────────────────────────────────

export function useDashboardStats() {
  return useQuery({
    queryKey: queryKeys.stats.dashboard(),
    queryFn: async () => {
      const [diseases, remedies, subscribers] = await Promise.all([
        (supabase as any).from("diseases").select("id", { count: "exact", head: true }),
        (supabase as any).from("remedies").select("id", { count: "exact", head: true }),
        (supabase as any).from("newsletter_subscribers").select("id", { count: "exact", head: true }),
      ]);
      return {
        totalDiseases: diseases.count ?? 0,
        totalRemedies: remedies.count ?? 0,
        totalSubscribers: subscribers.count ?? 0,
      };
    },
  });
}

// ─── NEWSLETTER ─────────────────────────────────────────────

export function useSubscribeNewsletter() {
  return useMutation({
    mutationFn: async (email: string) => {
      const { error } = await (supabase as any).from("newsletter_subscribers").insert({ email });
      if (error) throw error;
    },
  });
}


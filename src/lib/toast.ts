"use client";

import { create } from "zustand";

/**
 * Minimal toast store — design.md A9.
 * Toasts slide in bottom-right and auto-dismiss after 4s.
 * Consumed by `ui/Toaster` and `product/AddToCartButton`.
 */

export interface ToastOptions {
  description?: string;
  actionLabel?: string;
  href?: string;
}

export interface ToastItem extends ToastOptions {
  id: number;
  title: string;
}

interface ToastState {
  toasts: ToastItem[];
  push: (toast: ToastItem) => void;
  dismiss: (id: number) => void;
}

const AUTO_DISMISS_MS = 4000;
let nextId = 1;

export const useToastStore = create<ToastState>((set) => ({
  toasts: [],
  push: (toast) =>
    set((state) => ({ toasts: [...state.toasts, toast].slice(-4) })),
  dismiss: (id) =>
    set((state) => ({ toasts: state.toasts.filter((t) => t.id !== id) })),
}));

/** Fire a toast. Auto-dismisses after 4s. */
export function toast(title: string, opts?: ToastOptions): number {
  const id = nextId++;
  useToastStore.getState().push({ id, title, ...opts });
  if (typeof window !== "undefined") {
    window.setTimeout(() => useToastStore.getState().dismiss(id), AUTO_DISMISS_MS);
  }
  return id;
}

export function dismissToast(id: number): void {
  useToastStore.getState().dismiss(id);
}

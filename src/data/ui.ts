import { useSyncExternalStore } from 'react'

export type DialogState = { kind: 'add' } | { kind: 'backup' } | { kind: 'edit'; id: string } | { kind: 'time'; id: string }
export type Message = { key: number; text: string; about?: string; after?: string; undo?: () => Promise<unknown>; show?: string }

/** Things on screen that aren't saved. */
type UI = { dialog: DialogState | null; message: Message | null; newId: string | null }

let ui: UI = { dialog: null, message: null, newId: null }
const listeners = new Set<() => void>()
export const setUI = (change: Partial<UI>) => {
  ui = { ...ui, ...change }
  listeners.forEach((l) => l())
}
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => void listeners.delete(l)
}
export const useUI = () => useSyncExternalStore(subscribe, () => ui)

let key = 0
export const say = (message: Omit<Message, 'key'>) => setUI({ message: { ...message, key: ++key } })
export const titleId = (id: string) => `task-${id}`

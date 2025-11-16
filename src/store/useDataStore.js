
import { create } from 'zustand'

const LS_KEY = 'apple-store-manager-data'

export const useDataStore = create((set, get) => ({
  ready: false,
  data: {
    products: [],
    inventory: [],
    suppliers: [],
    employees: [],
    purchaseOrders: [],
  },
  boot(dataset) {
    if (get().ready) return
    const raw = localStorage.getItem(LS_KEY)
    const data = raw ? JSON.parse(raw) : dataset
    set({ data, ready: true })
  },
  save() {
    const { data } = get()
    localStorage.setItem(LS_KEY, JSON.stringify(data))
  },
  upsert(collection, item, idKey = 'id') {
    const { data } = get()
    const list = data[collection] ? [...data[collection]] : []
    const idx = list.findIndex((x) => x[idKey] === item[idKey])
    if (idx >= 0) list[idx] = item
    else list.push(item)
    const newData = { ...data, [collection]: list }
    set({ data: newData })
    localStorage.setItem(LS_KEY, JSON.stringify(newData))
  },
  remove(collection, id, idKey = 'id') {
    const { data } = get()
    const list = data[collection] ? data[collection].filter((x) => x[idKey] !== id) : []
    const newData = { ...data, [collection]: list }
    set({ data: newData })
    localStorage.setItem(LS_KEY, JSON.stringify(newData))
  },
}))

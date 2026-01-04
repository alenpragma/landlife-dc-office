import { create } from "zustand"
import { persist } from "zustand/middleware"

export interface LandFile {
  id: string
  name: string
  url: string
  size: number
}

export interface LandDocument {
  id: string
  upazila: string
  mouja: string
  khatianNo: string
  dagNo: string
  owners: string[]
  files: LandFile[] // changed from single file to multiple files
  createdAt: string
}

interface LandStore {
  documents: LandDocument[]
  upazilas: string[]
  moujas: Record<string, string[]>
  addDocument: (doc: Omit<LandDocument, "id" | "createdAt">) => void
  addUpazila: (name: string) => void
  addMouja: (upazila: string, name: string) => void
}

export const useLandStore = create<LandStore>()(
  persist(
    (set) => ({
      documents: [],
      upazilas: ["Savar", "Dhamrai", "Keraniganj"],
      moujas: {
        Savar: ["Savar City", "Ashulia"],
        Dhamrai: ["Dhamrai Town", "Kushura"],
      },
      addDocument: (doc) =>
        set((state) => ({
          documents: [
            ...state.documents,
            {
              ...doc,
              id: Math.random().toString(36).substr(2, 9),
              createdAt: new Date().toISOString(),
            },
          ],
        })),
      addUpazila: (name) =>
        set((state) => ({
          upazilas: [...new Set([...state.upazilas, name])],
        })),
      addMouja: (upazila, name) =>
        set((state) => ({
          moujas: {
            ...state.moujas,
            [upazila]: [...new Set([...(state.moujas[upazila] || []), name])],
          },
        })),
    }),
    { name: "land-storage" },
  ),
)

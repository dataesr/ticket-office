import { useToast } from "@dataesr/dsfr-plus"

export type Toast = ReturnType<typeof useToast>["toast"]

export interface Variation {
  id: string
  contact: {
    email: string
  }
  structure: {
    name: string
    id?: string
    acronym?: string
  }
  csv: string
  tags: VariationTags
  status: string
  created_at: string
  modified_at: string
  treated_at: string
  team?: string[]
  comment?: string
  threads?: any[]
}

export interface VariationItemProps {
  variation: Variation
  refetch: () => void
}

export type VariationTags = {
  file?: string
  index?: string
  notification?: string
}

export type VariationEditInputs = {
  contact?: { email?: string }
  structure?: { id?: string; name?: string; acronym?: string }
  status?: string
  tags?: VariationTags
  comment?: string
  team?: string
}

export type VariationsTypes = "publications" | "datasets"

import { Toast, Variation, VariationsTypes } from "../types"
import editVariations from "./edit-variations"

export default async function updateIndex(
  api: VariationsTypes,
  variations: Array<Variation>,
  toast: Toast,
  data: Record<string, unknown>
) {
  const indexName = data.index_name
  const url = `/api/bso-tasks`

  fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      if (response.ok) return response.json()
    })
    .then((data) => {
      editVariations(
        api,
        variations.map((variation) => variation.id),
        { tags: { index: data.id } }
      )
      toast?.({
        title: `L'index ${indexName} a été lancé avec succès ! (id: ${data.id})`,
        type: "success",
      })
    })
    .catch((error) => {
      console.error("updateIndex error:", error.message)
      toast?.({ title: "Une erreur est survenue lors de la création de l'index", type: "error" })
    })
}

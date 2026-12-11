import { Toast, Variation, VariationsTypes } from "../types";
import editVariations from "./edit-variations";
import { getContainer } from "../config/containers";

async function uploadFile(api: VariationsTypes, variation: Variation) {
  const container = getContainer(api);
  if (!container) {
    throw `uploadFile: Container not found for variations api ${api}`;
  }

  const url = `/api/storage`;
  const data = {
    container: container,
    filename: `${variation.structure?.id || variation.structure.name}.csv`,
    mimetype: "text/csv",
    buffer: variation.csv,
  };

  return fetch(url, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  })
    .then((response) => {
      if (!response.ok)
        throw new Error(`Error while uploading file for id ${variation.id}`);
    })
    .catch((error) => {
      throw error;
    });
}

export default async function uploadFiles(
  api: VariationsTypes,
  variations: Array<Variation>,
  toast: Toast
) {
  const inputs = { tags: { file: "uploaded" }, status: "ongoing" };

  return Promise.all(variations.map((variation) => uploadFile(api, variation)))
    .then(async () => {
      await editVariations(
        api,
        variations.map((variation) => variation.id),
        inputs
      );
      toast?.({
        title:
          variations?.length > 1
            ? "Les fichiers ont été chargés sur OVH avec succès !"
            : "Le fichier a été chargé sur OVH avec succès !",
        type: "success",
      });
    })
    .catch((error) => {
      console.error("uploadFiles error:", error.message);
      toast?.({
        title:
          "Une erreur est survenue lors du chargement des fichiers sur OVH.",
        type: "error",
      });
    });
}

const PICTOGRAMS = "/artwork/pictograms";

const SCANR_COLLECTIONS = [
  "contribute",
  "contribute_productions",
  "remove-user",
  "update-user-data",
];

export const getApplicationPictogram = (
  collectionName: string,
  fromApplication?: string
) => {
  if (collectionName.includes("local_variations") || fromApplication === "bso")
    return `${PICTOGRAMS}/document/document.svg`;
  if (fromApplication === "tableaux")
    return `${PICTOGRAMS}/digital/data-visualization.svg`;
  if (fromApplication === "scanr" || SCANR_COLLECTIONS.includes(collectionName))
    return `${PICTOGRAMS}/digital/search.svg`;
  return `${PICTOGRAMS}/digital/mail-send.svg`;
};

export const getPreview = (text?: string | null, length = 300) => {
  const plainText = (text ?? "").replace(/<[^>]+>/g, " ").trim();
  return plainText.length > length
    ? `${plainText.slice(0, length)}…`
    : plainText;
};

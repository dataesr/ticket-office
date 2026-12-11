import { useId, useState } from "react";
import {
  Button,
  ButtonGroup,
  Col,
  DismissibleTag,
  Modal,
  ModalContent,
  ModalFooter,
  ModalTitle,
  Row,
  TagGroup,
  TextArea,
  TextInput,
  useToast,
} from "@dataesr/dsfr-plus";
import { postHeaders } from "../../config/api";
import TagSelectionModal from "./modal-select-tags";
import { EditModalProps, Inputs } from "../../types";

const parseTags = (text: string) =>
  text
    .split(",")
    .map((tag) => tag.trim().toUpperCase())
    .filter(Boolean);

const EditModal: React.FC<EditModalProps> = ({
  isOpen,
  data,
  onClose,
  refetch,
  allTags,
  apiRoute,
}) => {
  const { toast } = useToast();
  const statusSelectId = useId();
  const tagsInputId = useId();
  const extraTextareaId = useId();
  const commentTextareaId = useId();

  const [showTagModal, setShowTagModal] = useState(false);
  const [tagInput, setTagInput] = useState("");
  const selectedProfile = localStorage.getItem("selectedProfile");

  const filteredTags = Array.isArray(allTags)
    ? [
        ...new Set(
          allTags
            .flat()
            .filter((tag) => typeof tag === "string" && tag.trim() !== "")
            .map((tag) => tag.toUpperCase())
        ),
      ].sort()
    : [];

  const [inputs, setInputs] = useState<Inputs>({
    team: [selectedProfile || ""],
    status: "treated",
    tags: data?.tags || [],
    comment: data?.comment || "",
    extra: data?.extra
      ? Object.entries(data.extra)
          .map(([key, value]) => `${key}: ${value}`)
          .join("\n")
      : "",
    contributionType: data?.contributionType || "",
  });

  const url = `/api/${apiRoute}/${data?.id}`;

  const handleInputChange = (
    key: keyof Inputs,
    value: Inputs[keyof Inputs]
  ) => {
    setInputs((prevInputs) => ({ ...prevInputs, [key]: value }));
  };

  const handleSubmit = async () => {
    try {
      const extraEntries = inputs.extra.split("\n").reduce(
        (acc, line) => {
          const [key, value] = line.split(":").map((part) => part.trim());
          if (key && value) acc[key] = value;
          return acc;
        },
        {} as Record<string, string>
      );

      const response = await fetch(url, {
        method: "PATCH",
        headers: postHeaders,
        body: JSON.stringify({
          ...inputs,
          tags: [...new Set([...inputs.tags, ...parseTags(tagInput)])],
          team: [selectedProfile],
          extra: extraEntries,
        }),
      });

      if (!response.ok) throw new Error("Erreur lors de la mise à jour");

      refetch();
      onClose();
      toast?.({
        title: "Les modifications ont été enregistrées avec succès !",
        type: "success",
      });
    } catch (error) {
      console.error("Erreur lors de la soumission:", error);
      toast?.({
        title: "Une erreur est survenue lors de l'enregistrement",
        type: "error",
      });
    }
  };

  const addTypedTags = () => {
    handleInputChange("tags", [
      ...new Set([...inputs.tags, ...parseTags(tagInput)]),
    ]);
    setTagInput("");
  };

  const handleTagRemove = (tagToRemove: string) => {
    handleInputChange(
      "tags",
      inputs.tags.filter((tag) => tag !== tagToRemove)
    );
  };

  return (
    <>
      <Modal isOpen={isOpen} hide={onClose}>
        <ModalTitle>Édition</ModalTitle>
        <ModalContent>
          <div className="fr-select-group fr-mb-3w">
            <label className="fr-label" htmlFor={statusSelectId}>
              Statut
            </label>
            <select
              id={statusSelectId}
              className="fr-select"
              value={inputs.status}
              onChange={(e) => handleInputChange("status", e.target.value)}
            >
              <option value="treated">Traité</option>
              <option value="new">Nouveau</option>
              <option value="ongoing">En traitement</option>
            </select>
          </div>

          <TextInput
            id={tagsInputId}
            type="text"
            label="Ajouter des tags"
            hint="Séparez les tags par des virgules, puis appuyez sur Entrée"
            disableAutoValidation
            value={tagInput}
            onChange={(e) => setTagInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key !== "Enter") return;
              e.preventDefault();
              addTypedTags();
            }}
          />
          {inputs.tags.length > 0 && (
            <TagGroup>
              {inputs.tags.map((tag) => (
                <DismissibleTag
                  key={tag}
                  type="button"
                  size="sm"
                  aria-label={`Retirer le tag ${tag}`}
                  onClick={() => handleTagRemove(tag)}
                >
                  {tag}
                </DismissibleTag>
              ))}
            </TagGroup>
          )}

          <Button
            type="button"
            variant="secondary"
            size="sm"
            className="fr-mb-3w"
            onClick={() => setShowTagModal(true)}
          >
            Choisir parmi les tags existants
          </Button>

          <Row gutters className="fr-mb-3w">
            <Col xs={12} md={6}>
              <TextArea
                id={extraTextareaId}
                label="Ajouter des extra"
                hint="Exemple : clé: valeur"
                disableAutoValidation
                rows={4}
                value={inputs.extra}
                onChange={(e) => handleInputChange("extra", e.target.value)}
              />
            </Col>
            <Col xs={12} md={6}>
              <TextArea
                id={commentTextareaId}
                label="Commentaire"
                hint="Ajouter un commentaire"
                disableAutoValidation
                rows={4}
                value={inputs.comment}
                onChange={(e) => handleInputChange("comment", e.target.value)}
              />
            </Col>
          </Row>

        </ModalContent>
        <ModalFooter>
          <ButtonGroup align="right" isInlineFrom="lg" isReversed>
            <Button type="button" onClick={handleSubmit}>
              Enregistrer
            </Button>
            <Button type="button" variant="secondary" onClick={onClose}>
              Annuler
            </Button>
          </ButtonGroup>
        </ModalFooter>
      </Modal>

      <TagSelectionModal
        isOpen={showTagModal}
        allTags={filteredTags}
        onClose={(selectedTags) => {
          setInputs((prev) => ({
            ...prev,
            tags: [...new Set([...prev.tags, ...selectedTags])],
          }));
          setShowTagModal(false);
        }}
      />
    </>
  );
};

export default EditModal;

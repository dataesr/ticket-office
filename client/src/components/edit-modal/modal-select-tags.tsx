import { useState } from "react";
import {
  Button,
  ButtonGroup,
  Modal,
  ModalContent,
  ModalFooter,
  ModalTitle,
  SelectableTag,
  TagGroup,
  TextInput,
} from "@dataesr/dsfr-plus";
import { TagSelectionModalProps } from "../../types";

const TagSelectionModal: React.FC<TagSelectionModalProps> = ({
  isOpen,
  allTags,
  onClose,
}) => {
  const [query, setQuery] = useState("");
  const [selectedTags, setSelectedTags] = useState<string[]>([]);

  const toggleTag = (tag: string) => {
    setSelectedTags((prev) =>
      prev.includes(tag) ? prev.filter((t) => t !== tag) : [...prev, tag]
    );
  };

  const close = (tags: string[]) => {
    setQuery("");
    setSelectedTags([]);
    onClose(tags);
  };

  return (
    <Modal isOpen={isOpen} hide={() => close([])}>
      <ModalTitle>Choisir parmi les tags existants</ModalTitle>
      <ModalContent>
        <TextInput
          type="search"
          label="Filtrer les tags"
          disableAutoValidation
          value={query}
          onChange={(e) => setQuery(e.target.value)}
        />
        <TagGroup>
          {allTags
            .filter((tag) => tag.includes(query.trim().toUpperCase()))
            .map((tag) => (
              <SelectableTag
                key={tag}
                type="button"
                size="sm"
                selected={selectedTags.includes(tag)}
                onClick={() => toggleTag(tag)}
              >
                {tag}
              </SelectableTag>
            ))}
        </TagGroup>
      </ModalContent>
      <ModalFooter>
        <ButtonGroup align="right" isInlineFrom="lg" isReversed>
          <Button type="button" onClick={() => close(selectedTags)}>
            Valider
          </Button>
          <Button type="button" variant="secondary" onClick={() => close([])}>
            Annuler
          </Button>
        </ButtonGroup>
      </ModalFooter>
    </Modal>
  );
};

export default TagSelectionModal;

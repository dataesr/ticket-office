import {
  Button,
  ButtonGroup,
  Modal,
  ModalContent,
  ModalTitle,
} from "@dataesr/dsfr-plus";
import profiles from "../../config/profil-config.json";
import { ProfileModalProps } from "../../types";

const ProfileModal: React.FC<ProfileModalProps> = ({
  isOpen,
  onClose,
  onSelectProfile,
}) => (
  <Modal isOpen={isOpen} hide={onClose}>
    <ModalTitle>Choisissez votre profil</ModalTitle>
    <ModalContent>
      <ButtonGroup isInlineFrom="xs">
        {profiles.map((profile) => (
          <Button
            key={profile}
            variant="secondary"
            onClick={() => {
              onSelectProfile(profile);
              onClose();
            }}
          >
            {profile}
          </Button>
        ))}
      </ButtonGroup>
    </ModalContent>
  </Modal>
);

export default ProfileModal;

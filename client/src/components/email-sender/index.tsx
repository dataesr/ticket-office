import { useState } from "react";
import {
  Alert,
  Modal,
  ModalContent,
  ModalTitle,
  Text,
  useToast,
} from "@dataesr/dsfr-plus";
import EmailForm from "../mail-form";
import { Contribution, Contribute_Production } from "../../types";

type EmailSenderProps = {
  contribution: Contribution | Contribute_Production;
  refetch: () => void;
  apiRoute: string;
  collectionName: string;
};

function EmailSender({
  contribution,
  refetch,
  apiRoute,
  collectionName,
}: EmailSenderProps) {
  const { toast } = useToast();
  const [userResponse, setUserResponse] = useState("");
  const [showPreviewModal, setShowPreviewModal] = useState(false);
  const apiBaseUrl = "/api/reply-to-contribution";
  const selectedProfile = localStorage.getItem("selectedProfile");

  const sendEmail = async () => {
    const formattedResponse = userResponse.replace(/\n/g, "<br/>");

    const emailPayload = {
      contributionId: contribution.id,
      collectionName,
      to: contribution.email,
      name: contribution.name,
      subject: `Réponse à votre contribution, référence ${collectionName}-${contribution.id}`,
      userResponse: formattedResponse,
      selectedProfile,
      message: contribution.message,
    };

    try {
      const response = await fetch(apiBaseUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(emailPayload),
      });

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      refetch();
      setUserResponse("");
      toast?.({ title: "Mail envoyé !", type: "success" });
    } catch (error) {
      console.error("Erreur lors de l'envoi du mail", error);
      toast?.({ title: "Erreur lors de l'envoi du mail", type: "error" });
    }
  };

  return (
    <>
      <EmailForm
        userResponse={userResponse}
        setUserResponse={setUserResponse}
        handlePreview={() => setShowPreviewModal(true)}
        sendEmail={sendEmail}
        apiRoute={apiRoute}
        contribution={contribution}
      />

      <Modal isOpen={showPreviewModal} hide={() => setShowPreviewModal(false)}>
        <ModalTitle>Prévisualisation du mail</ModalTitle>
        <ModalContent>
          <Text>
            De : {`${selectedProfile} de l'équipe scanR <support@scanr.fr>`}
          </Text>
          <Text>À : {`${contribution?.name} <${contribution?.email}>`}</Text>
          <Text>
            Objet : Réponse à votre contribution, référence {contribution?.id}
          </Text>
          <Text className="fr-text--bold fr-mb-1w">Message :</Text>
          {userResponse ? (
            <pre className="fr-p-2w">{userResponse}</pre>
          ) : (
            <Alert
              variant="warning"
              title="Réponse vide"
              titleAs="p"
              description="Rédigez votre réponse avant de prévisualiser le mail."
            />
          )}
        </ModalContent>
      </Modal>
    </>
  );
}

export default EmailSender;

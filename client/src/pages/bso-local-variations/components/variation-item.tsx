import { useState } from "react"
import {
  Badge,
  BadgeGroup,
  Button,
  ButtonGroup,
  Callout,
  Col,
  Notice,
  Row,
  Text,
  Title,
} from "@dataesr/dsfr-plus"
import { BadgeStatus, StatusLabel } from "../../../utils"
import "../styles/styles.scss"
import { VariationItemProps } from "../types"
import { CopyButton } from "../../../components/copy-button"
import { useCopyToClipboard } from "../../../hooks/useCopyToClipboard"
import EditModal from "./edit-modal"
import { tagGetColor, tagGetIcon } from "../config/tags"
import downloadFile from "../actions/download-file"
import readCSV from "../_utils/read-csv"
import { useVariationsContext } from "../context"
import Threads from "./threads"
import UploadModal from "./upload-modal"
import EmailBox from "./email-box"
import getBsoTaskStatus from "../_utils/get-bso-task-status"
import getFileContent from "../_utils/get-file-content"

const CSV_FIELDS = ["doi", "hal_coll_code", "hal_id", "hal_struct_id", "nnt_etab", "nnt_id"]

const describeCsv = (count: Record<string, number> = {}) =>
  CSV_FIELDS.filter((field) => count[field])
    .map((field) => `${count[field]} ${field === "doi" ? "DOI" : field}`)
    .join(", ")

const VariationItem: React.FC<VariationItemProps> = ({ variation }) => {
  const [showEditModal, setShowEditModal] = useState<boolean>(false)
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false)
  const { copiedText, copyToClipboard } = useCopyToClipboard()
  const { getCodeFromBSO, getCommentsNameFromBSO } = useVariationsContext()
  const countCsv = readCSV(variation.csv)
  const { content: remoteContent, refetch } = getFileContent(
    variation.structure?.id
  )
  const countRemoteCsv = readCSV(remoteContent)
  const indexTag: string = getBsoTaskStatus(variation.tags?.index)
  const codeTag: string = getCodeFromBSO(variation.structure?.id)
  const commentsName: string = getCommentsNameFromBSO(variation.structure?.id)

  return (
    <>
      <Row>
        <BadgeGroup>
          <Badge size="sm" color={BadgeStatus({ status: variation?.status })}>
            {StatusLabel({ status: variation?.status })}
          </Badge>
          <Badge
            size="sm"
            color={tagGetColor("file", variation?.tags?.file)}
            icon={tagGetIcon("file", variation?.tags?.file)}
          >
            File: {variation.tags.file || "none"}
          </Badge>
          <Badge
            size="sm"
            color={tagGetColor("code", codeTag)}
            icon={tagGetIcon("code", codeTag)}
          >
            Config: {codeTag}
          </Badge>
          <Badge
            size="sm"
            color={tagGetColor("index", indexTag)}
            icon={tagGetIcon("index", indexTag)}
          >
            Index: {indexTag}
          </Badge>
          <Badge
            size="sm"
            color={tagGetColor("notification", variation?.tags?.notification)}
            icon={tagGetIcon("notification", variation?.tags?.notification)}
          >
            Notif: {variation.tags.notification || "none"}
          </Badge>
          {variation?.comment && variation?.team && (
            <Badge size="sm" color="blue-ecume" className="fr-mr-1w fr-mb-1w">
              {`Commenté par ${variation.team}`}
            </Badge>
          )}
        </BadgeGroup>
      </Row>
      <Row>
        <Col>
          <Title look="h5">
            {variation.structure.name} ({variation.id})
            <CopyButton
              text={variation.id}
              copiedText={copiedText}
              onCopy={copyToClipboard}
              ariaLabel="Copier l'identifiant de la demande"
            />
          </Title>
        </Col>
        <Text size="sm">
          <i className="date">
            Reçu le {new Date(variation.created_at)?.toLocaleDateString()}
          </i>
        </Text>
      </Row>
      {!variation.structure?.id && (
        <Notice className="fr-mb-2w" type="warning" closeMode="disallow">
          La demande ne contient pas d'identifiant de structure!
        </Notice>
      )}
      {commentsName &&
        variation.structure?.acronym &&
        !commentsName.includes(variation.structure.acronym) && (
          <Notice className="fr-mb-2w" type="warning" closeMode="disallow">
            L'acronyme renseigné diffère de la configuration BSO!
          </Notice>
        )}
      <Row>
        <Col>
          <Text size="sm">
            Email de contact: <strong>{variation.contact.email}</strong>
            <CopyButton
              text={variation.contact.email}
              copiedText={copiedText}
              onCopy={copyToClipboard}
              ariaLabel="Copier l'email de contact"
            />
          </Text>
          <Text size="sm">
            Nom de la structure: <strong>{variation.structure.name}</strong>
            <CopyButton
              text={variation.structure.name}
              copiedText={copiedText}
              onCopy={copyToClipboard}
              ariaLabel="Copier le nom de la structure"
            />
          </Text>
          <Text size="sm">
            ID de la structure:{" "}
            <strong>{variation.structure?.id || "Non renseigné"}</strong>
            <CopyButton
              text={variation.structure.id}
              copiedText={copiedText}
              onCopy={copyToClipboard}
              ariaLabel="Copier l'identifiant de la structure"
            />
          </Text>
          <Row>
            <Text size="sm">
              Acronyme de la structure:{" "}
              <strong>{variation.structure?.acronym || "Non renseigné"}</strong>
              <CopyButton
                text={variation.structure.acronym}
                copiedText={copiedText}
                onCopy={copyToClipboard}
                ariaLabel="Copier l'acronyme de la structure"
              />
            </Text>
            <Text className="fr-ml-2w" size="sm">
              {"(Config: "}
              <strong>{commentsName || "Non renseigné"}</strong>
              {") "}
            </Text>
          </Row>
        </Col>
      </Row>
      <Row>
        <Col>
          {variation?.modified_at && !variation?.treated_at && (
            <Text size="sm">
              {variation.team ? `Édité par ${variation.team} le ` : ""}
              <strong>
                {new Date(variation.modified_at).toLocaleDateString()} à{" "}
                {new Date(variation.modified_at).toLocaleTimeString()}
              </strong>
            </Text>
          )}
          {variation?.treated_at && (
            <Text size="sm">
              Traité ({variation?.team || ""})
              <strong>
                : {new Date(variation.treated_at).toLocaleDateString()} à{" "}
                {new Date(variation.treated_at).toLocaleTimeString()}
              </strong>
            </Text>
          )}
        </Col>
        <Col>
          {variation?.comment && (
            <Text size="sm">
              Commentaire ({variation.team ? variation.team[0] : ""}){" "}
              <strong>: {variation.comment}</strong>
            </Text>
          )}
        </Col>
      </Row>
      <Row gutters>
        <Col md={7}>
          <Callout
            action={
              <Button
                variant="secondary"
                size="sm"
                icon="download-line"
                onClick={() => downloadFile(variation)}
                disabled={!variation.csv}
              >
                Télécharger le fichier
              </Button>
            }
            color="brown-caramel"
            title="Périmètre de la demande"
          >
            {describeCsv(countCsv) || "Aucun identifiant"}
          </Callout>
        </Col>
        <Col md={5}>
          <Callout
            action={
              <Button variant="secondary" size="sm" icon="refresh-line" onClick={() => refetch()}>
                Actualiser
              </Button>
            }
            color="blue-ecume"
            title="Fichier sur OVH"
          >
            {remoteContent
              ? `${variation.structure?.id}.csv : ${describeCsv(countRemoteCsv) || "aucun identifiant"}`
              : `${variation.structure?.id}.csv non trouvé`}
          </Callout>
        </Col>
      </Row>
      <EditModal
        variations={[variation]}
        isOpen={showEditModal}
        onClose={() => setShowEditModal(false)}
      />
      <UploadModal
        variations={[variation]}
        isOpen={showUploadModal}
        onClose={() => setShowUploadModal(false)}
      />
      <ButtonGroup isInlineFrom="md" className="fr-mb-5w fr-mt-3w">
        <Button icon="edit-line" onClick={() => setShowEditModal(true)}>
          Éditer la demande
        </Button>
        <Button
          variant="secondary"
          icon="server-line"
          disabled={!variation.structure.id}
          onClick={() => setShowUploadModal(true)}
        >
          Charger le fichier sur OVH
        </Button>
      </ButtonGroup>
      <Threads variation={variation} />
      <EmailBox variation={variation} />
    </>
  )
}

export default VariationItem

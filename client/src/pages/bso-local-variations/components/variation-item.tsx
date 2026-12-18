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
import InfoRow from "../../../components/info-row"
import ResponseThread from "../../../components/response-thread"
import { useCopyToClipboard } from "../../../hooks/useCopyToClipboard"
import EditModal from "./edit-modal"
import { tagGetColor, tagGetIcon } from "../config/tags"
import downloadFile from "../actions/download-file"
import readCSV from "../_utils/read-csv"
import { useVariationsContext } from "../context"
import UploadModal from "./upload-modal"
import EmailBox from "./email-box"
import getBsoTaskStatus from "../_utils/get-bso-task-status"
import getFileContent from "../_utils/get-file-content"

const CSV_FIELDS = ["doi", "hal_coll_code", "hal_id", "hal_struct_id", "nnt_etab", "nnt_id"]

const describeCsv = (count: Record<string, number> = {}) =>
  CSV_FIELDS.filter((field) => count[field])
    .map((field) => `${count[field]} ${field === "doi" ? "DOI" : field}`)
    .join(", ")

const formatAction = (date: string, team?: string[]) =>
  `${team ? `par ${team} ` : ""}le ${new Date(date).toLocaleDateString()} à ${new Date(date).toLocaleTimeString()}`

const VariationItem: React.FC<VariationItemProps> = ({ variation }) => {
  const [showEditModal, setShowEditModal] = useState<boolean>(false)
  const [showUploadModal, setShowUploadModal] = useState<boolean>(false)
  const copy = useCopyToClipboard()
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
      <Title as="h2" look="h5" className="fr-mb-0">
        {variation.structure.name}
      </Title>
      <Text size="sm" className="fr-text-mention--grey">
        Reçu le {new Date(variation.created_at).toLocaleDateString()} · Réf. {variation.id}
        <CopyButton
          text={variation.id}
          copiedText={copy.copiedText}
          onCopy={copy.copyToClipboard}
          ariaLabel="Copier l'identifiant de la demande"
        />
      </Text>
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
      <Row gutters className="fr-mb-2w">
        <InfoRow
          {...copy}
          icon="mail-line"
          label="Email de contact"
          value={variation.contact.email}
          copyText={variation.contact.email}
        />
        <InfoRow
          {...copy}
          icon="building-line"
          label="Nom de la structure"
          value={variation.structure.name}
          copyText={variation.structure.name}
        />
        <InfoRow
          {...copy}
          icon="links-line"
          label="ID de la structure"
          value={variation.structure?.id || "Non renseigné"}
          copyText={variation.structure?.id}
        />
        <InfoRow
          {...copy}
          icon="bookmark-line"
          label="Acronyme de la structure"
          value={variation.structure?.acronym || "Non renseigné"}
          copyText={variation.structure?.acronym}
        />
        <InfoRow
          {...copy}
          icon="settings-5-line"
          label="Nom dans la configuration BSO"
          value={commentsName || "Non renseigné"}
        />
        {variation.modified_at && !variation.treated_at && (
          <InfoRow {...copy} icon="edit-line" label="Modifié" value={formatAction(variation.modified_at, variation.team)} />
        )}
        {variation.treated_at && (
          <InfoRow {...copy} icon="team-line" label="Traité" value={formatAction(variation.treated_at, variation.team)} />
        )}
        {variation.comment && (
          <InfoRow
            {...copy}
            icon="message-2-line"
            label={`Commentaire${variation.team?.[0] ? ` (${variation.team[0]})` : ""}`}
            value={variation.comment}
          />
        )}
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
      <ResponseThread threads={variation.threads} contributorName={variation.contact.email} />
      <EmailBox variation={variation} />
    </>
  )
}

export default VariationItem

import { Badge, Table, Text } from "@dataesr/dsfr-plus";
import { Certificate } from "../api";
import { CERTIFICATE_OWNERS, Organisme } from "../certificate-owners";

const URGENCE_COLORS = {
  Critique: "error",
  Élevée: "warning",
  Moyenne: "info",
  Faible: "success",
} as const;

const ORGANISME_COLORS = {
  DISD: "blue-ecume",
  DNE: "purple-glycine",
  HuWise: "orange-terre-battue",
} as const;

const getRemainingDaysClassName = (days: number) => {
  if (days <= 5) return "fr-text-default--error";
  if (days <= 30) return "fr-text-default--warning";
  return "";
};

const OrganismeBadge = ({ organisme }: { organisme?: Organisme }) =>
  organisme ? (
    <Badge color={ORGANISME_COLORS[organisme]} size="sm" noIcon>
      {organisme}
    </Badge>
  ) : (
    "Non renseigné"
  );

type CertificatesTableProps = { certificates: Certificate[] };

const CertificatesTable = ({ certificates }: CertificatesTableProps) => (
  <Table
    caption="Certificats SSL surveillés"
    captionPosition="hidden"
    className="fr-table--layout-fixed"
    headers={[
      "Site",
      "Date d'expiration",
      "Jours restants",
      "Statut",
      "Urgence",
      "Gestion",
      "Hébergement",
    ]}
    rows={certificates.map((certificate) => {
      const owner = CERTIFICATE_OWNERS[certificate.site];

      return [
        <>
          <strong>{certificate.site}</strong>
          {certificate.error && (
            <Text size="xs" className="fr-text-default--error fr-mb-0">
              {certificate.error}
            </Text>
          )}
        </>,
        certificate.expiration,
        <Text
          as="span"
          className={getRemainingDaysClassName(certificate.joursRestants)}
        >
          {certificate.joursRestants < 0 ? "Expiré" : certificate.joursRestants}
        </Text>,
        certificate.statut,
        <Badge color={URGENCE_COLORS[certificate.urgence] ?? "info"} size="sm">
          {certificate.urgence}
        </Badge>,
        <OrganismeBadge organisme={owner?.gestion} />,
        <OrganismeBadge organisme={owner?.hebergement} />,
      ];
    })}
  />
);

export default CertificatesTable;

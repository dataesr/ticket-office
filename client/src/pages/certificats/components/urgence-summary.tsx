import { Card, Col, Row } from "@dataesr/dsfr-plus";
import { Certificate } from "../api";

const URGENCE_LABELS = [
  { urgence: "Critique", label: "Critiques" },
  { urgence: "Élevée", label: "Urgence élevée" },
  { urgence: "Moyenne", label: "Urgence moyenne" },
  { urgence: "Faible", label: "Valides" },
];

type UrgenceSummaryProps = { certificates: Certificate[] };

const UrgenceSummary = ({ certificates }: UrgenceSummaryProps) => (
  <Row gutters>
    {URGENCE_LABELS.map(({ urgence, label }) => (
      <Col xs="12" md="3" key={urgence}>
        <Card
          description={label}
          size="sm"
          title={String(
            certificates.filter(
              (certificate) => certificate.urgence === urgence
            ).length
          )}
          titleAs="h2"
        />
      </Col>
    ))}
  </Row>
);

export default UrgenceSummary;

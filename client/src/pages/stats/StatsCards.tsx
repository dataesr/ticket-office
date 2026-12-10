import { Col, Row, Tile } from "@dataesr/dsfr-plus";
import { formatDuration, formatNumber } from "./utils";

const PICTOGRAMS = "/artwork/pictograms";

interface MatomoStats {
  nb_uniq_visitors?: number;
  nb_visits: number;
  nb_actions: number;
  avg_time_on_site: number;
  bounce_rate: string;
  nb_actions_per_visit: number;
}

interface StatsCardsProps {
  stats: MatomoStats;
}

const Value = ({ children }: { children: React.ReactNode }) => (
  <span className="fr-h3">{children}</span>
);

const StatsCards = ({ stats }: StatsCardsProps) => {
  return (
    <>
      <Row gutters>
        {Number(stats.nb_uniq_visitors) > 0 && (
          <Col xs="12" md="6" lg="3">
            <Tile
              description={
                <Value>
                  {stats.nb_uniq_visitors
                    ? formatNumber(stats.nb_uniq_visitors)
                    : "N/A"}
                </Value>
              }
              pictogram={`${PICTOGRAMS}/digital/avatar.svg`}
              title="Visiteurs uniques"
              titleAs="h2"
            />
          </Col>
        )}

        {Number(stats.nb_visits) > 0 && (
          <Col xs="12" md="6" lg="3">
            <Tile
              description={<Value>{formatNumber(stats.nb_visits)}</Value>}
              pictogram={`${PICTOGRAMS}/digital/internet.svg`}
              title="Visites"
              titleAs="h2"
            />
          </Col>
        )}

        {Number(stats.nb_actions) > 0 &&
          Number.isFinite(stats.nb_actions / (stats.nb_visits || 1)) && (
            <Col xs="12" md="6" lg="3">
              <Tile
                description={<Value>{formatNumber(stats.nb_actions)}</Value>}
                detail={
                  stats.nb_visits > 0 &&
                  Number.isFinite(stats.nb_actions / stats.nb_visits) &&
                  `${(stats.nb_actions / stats.nb_visits).toFixed(1)} par visite`
                }
                pictogram={`${PICTOGRAMS}/document/document.svg`}
                title="Pages vues"
                titleAs="h2"
              />
            </Col>
          )}

        <Col xs="12" md="6" lg="3">
          <Tile
            description={
              <Value>{formatDuration(stats.avg_time_on_site)}</Value>
            }
            pictogram={`${PICTOGRAMS}/digital/calendar.svg`}
            title="Durée moyenne"
            titleAs="h2"
          />
        </Col>
      </Row>

      <Row gutters className="fr-mt-3w">
        <Col xs="12" md="6">
          <Tile
            description={<Value>{stats.bounce_rate}</Value>}
            detail="Pourcentage de visites d'une seule page"
            horizontal
            pictogram={`${PICTOGRAMS}/digital/data-visualization.svg`}
            title="Taux de rebond"
            titleAs="h2"
          />
        </Col>
        {Number(stats.nb_actions_per_visit) > 0 &&
          Number.isFinite(stats.nb_actions_per_visit) && (
            <Col xs="12" md="6">
              <Tile
                description={
                  <Value>{stats.nb_actions_per_visit.toFixed(1)}</Value>
                }
                detail="Nombre moyen d'actions par visite"
                horizontal
                pictogram={`${PICTOGRAMS}/digital/application.svg`}
                title="Actions par visite"
                titleAs="h2"
              />
            </Col>
          )}
      </Row>
    </>
  );
};

export default StatsCards;

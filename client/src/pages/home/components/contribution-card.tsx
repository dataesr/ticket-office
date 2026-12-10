import { Tile } from "@dataesr/dsfr-plus";
import { UnifiedContribution } from "../../../types";
import { getContributionLink } from "../../../utils/contribution-links";
import { formatDate, formatTime } from "../../../utils/format-date";
import { getApplicationPictogram, getPreview } from "../../../utils/tile";
import { getContributionTitle } from "../utils";
import ContributionBadges from "./contribution-badges";

type ContributionCardProps = { contribution: UnifiedContribution };

const ContributionCard = ({ contribution }: ContributionCardProps) => (
  <Tile
    className="fr-mb-3w"
    description={getPreview(contribution.message)}
    detail={[
      `${formatDate(contribution.created_at)} à ${formatTime(contribution.created_at)}`,
      contribution.email || contribution.contact?.email,
    ]
      .filter(Boolean)
      .join(" - ")}
    horizontal
    href={getContributionLink(
      contribution.collectionName,
      contribution.fromApplication,
      contribution.id
    )}
    pictogram={getApplicationPictogram(
      contribution.collectionName,
      contribution.fromApplication
    )}
    title={getContributionTitle(contribution)}
    titleAs="h2"
  >
    <ContributionBadges contribution={contribution} />
  </Tile>
);

export default ContributionCard;

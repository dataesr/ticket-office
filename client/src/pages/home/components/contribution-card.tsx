import { Tile } from "@dataesr/dsfr-plus";
import { UnifiedContribution } from "../../../types";
import { getContributionLink } from "../../../utils/contribution-links";
import { formatDate, formatTime } from "../../../utils/format-date";
import { getContributionPictogram, getContributionTitle } from "../utils";
import ContributionBadges from "./contribution-badges";

const MESSAGE_PREVIEW_LENGTH = 300;

type ContributionCardProps = { contribution: UnifiedContribution };

const ContributionCard = ({ contribution }: ContributionCardProps) => {
  const message = contribution.message ?? "";

  return (
    <Tile
      className="fr-mb-3w"
      description={
        message.length > MESSAGE_PREVIEW_LENGTH
          ? `${message.slice(0, MESSAGE_PREVIEW_LENGTH)}…`
          : message
      }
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
      pictogram={getContributionPictogram(contribution)}
      title={getContributionTitle(contribution)}
      titleAs="h2"
    >
      <ContributionBadges contribution={contribution} />
    </Tile>
  );
};

export default ContributionCard;

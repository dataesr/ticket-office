import { Badge, BadgeGroup, Tile } from "@dataesr/dsfr-plus";
import collectionNameMapping, { SentEmail } from "../utils";
import { getContributionLink } from "../../../utils/contribution-links";
import { getApplicationPictogram, getPreview } from "../../../utils/tile";

interface LastMailsSentProps {
  data: {
    emails: SentEmail[];
  };
}

const SCANR_COLLECTIONS = [
  "Changement de nom",
  "Lier des publications",
  "Contribution par objets",
];

const LastMailsSentItem: React.FC<LastMailsSentProps> = ({ data }) => (
  <>
    {data.emails.map((mail) => {
      const link = getContributionLink(
        mail.collectionName,
        mail.fromApplication,
        mail.contributionId
      );
      const sentDate = new Date(mail.sentAt);
      const formattedDate = sentDate.toLocaleDateString("fr-FR");
      const formattedTime = sentDate.toLocaleTimeString("fr-FR", {
        hour: "2-digit",
        minute: "2-digit",
      });
      const label =
        collectionNameMapping[mail.collectionName] || mail.collectionName;

      return (
        <Tile
          className="fr-mb-3w"
          description={getPreview(mail.userResponse)}
          detail={`Envoyé le ${formattedDate} à ${formattedTime} - ${mail.to}`}
          horizontal
          href={link}
          key={mail._id}
          pictogram={getApplicationPictogram(
            mail.collectionName,
            mail.fromApplication
          )}
          title={`Réponse de ${mail.selectedProfile} à ${mail.name}`}
          titleAs="h2"
        >
          <BadgeGroup>
            <Badge size="sm" color="green-menthe">
              {label}
            </Badge>
            {SCANR_COLLECTIONS.includes(label) && (
              <Badge size="sm" color="blue-ecume">
                scanR
              </Badge>
            )}
            {label === "Demande de bso local" && (
              <Badge size="sm" color="blue-ecume">
                BSO
              </Badge>
            )}
            {mail.fromApplication && (
              <Badge size="sm" color="blue-ecume">
                {mail.fromApplication}
              </Badge>
            )}
          </BadgeGroup>
        </Tile>
      );
    })}
  </>
);

export default LastMailsSentItem;

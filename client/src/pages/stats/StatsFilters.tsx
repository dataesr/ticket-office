import {
  Col,
  Row,
  SegmentedControl,
  SegmentedElement,
} from "@dataesr/dsfr-plus";
import { MATOMO_SITES } from "../../config/matomo-sites";

const QUICK_DATES = [
  { value: "today", label: "Aujourd'hui" },
  { value: "yesterday", label: "Hier" },
  { value: "last7", label: "7 derniers jours" },
  { value: "last30", label: "30 derniers jours" },
];

interface StatsFiltersProps {
  site: string;
  setSite: (site: string) => void;
  period: "day" | "week" | "month" | "year";
  setPeriod: (period: "day" | "week" | "month" | "year") => void;
  customDate: string;
  handleCustomDateChange: (value: string) => void;
  handleQuickDate: (value: string) => void;
  isQuickActive: (key: string) => boolean;
}

const StatsFilters = ({
  site,
  setSite,
  period,
  setPeriod,
  customDate,
  handleCustomDateChange,
  handleQuickDate,
  isQuickActive,
}: StatsFiltersProps) => {
  return (
    <div className="stats-filters">
      <Row gutters>
        <Col xs="12" sm="6" md="5">
          <div>
            <label htmlFor="site-select" className="fr-label">
              Application
            </label>
            <select
              id="site-select"
              className="fr-select"
              value={site}
              onChange={(e) => setSite(e.target.value)}
            >
              {Object.entries(MATOMO_SITES).map(([key, value]) => (
                <option key={key} value={key}>
                  {value.name}
                </option>
              ))}
            </select>
          </div>
        </Col>
        <Col xs="12" sm="6" md="6">
          <div className="filter-group">
            <label htmlFor="period-select" className="fr-label">
              Période
            </label>
            <select
              id="period-select"
              className="fr-select"
              value={period}
              onChange={(e) =>
                setPeriod(e.target.value as StatsFiltersProps["period"])
              }
            >
              <option value="day">Jour</option>
              <option value="week">Semaine</option>
              <option value="month">Mois</option>
              <option value="year">Année</option>
            </select>
          </div>
        </Col>
        <Col xs="12" sm="6" md="6">
          <div className="filter-group">
            <label htmlFor="custom-date" className="fr-label">
              Date
            </label>
            <input
              id="custom-date"
              type="date"
              className="fr-input"
              value={customDate}
              onChange={(e) => handleCustomDateChange(e.target.value)}
            />
          </div>
        </Col>
      </Row>
      <SegmentedControl
        className="fr-mt-2w"
        isLegendHidden
        label="Raccourcis de date"
        name="quick-date"
        onChangeValue={handleQuickDate}
      >
        {QUICK_DATES.map(({ value, label }) => (
          <SegmentedElement
            checked={isQuickActive(value)}
            key={value}
            label={label}
            value={value}
          />
        ))}
      </SegmentedControl>
    </div>
  );
};

export default StatsFilters;

type PreviewKind = "voting" | "delivery" | "booking" | "quotes" | "erp";

interface Props {
  title: string;
  category: string;
  preview: PreviewKind;
}

const previewCopy: Record<PreviewKind, { eyebrow: string; main: string; detail: string }> = {
  voting: { eyebrow: "VOTER PORTAL", main: "Your vote is secure", detail: "Identity verified" },
  delivery: { eyebrow: "DELIVERY DASHBOARD", main: "Today's orders", detail: "Route ready" },
  booking: { eyebrow: "TICKET BOOKING", main: "Choose your seats", detail: "12 seats available" },
  quotes: { eyebrow: "DAILY QUOTE", main: "A thought for today", detail: "Save · Share · Explore" },
  erp: { eyebrow: "CAMPUS ERP", main: "Institution overview", detail: "Academic operations" },
};

const WorkImage = ({ title, category, preview }: Props) => {
  const copy = previewCopy[preview];

  return (
    <div className="work-image">
      <div
        className={`work-preview work-preview--${preview}`}
        role="img"
        aria-label={`Illustrative project preview for ${title}`}
      >
        <div className="preview-toolbar">
          <span className="preview-window-dots" aria-hidden="true">
            <i /> <i /> <i />
          </span>
          <span>{category}</span>
          <span className="preview-label">PROJECT PREVIEW</span>
        </div>
        <div className="preview-screen">
          <div className="preview-heading">
            <span>{copy.eyebrow}</span>
            <h3>{copy.main}</h3>
            <p>{copy.detail}</p>
          </div>
          {preview === "quotes" ? (
            <div className="preview-quote-card">
              <span className="preview-quote-mark">“</span>
              <div className="preview-lines"><i /><i /><i /></div>
              <span className="preview-quote-author">DAILY INSPIRATION</span>
            </div>
          ) : preview === "booking" ? (
            <div className="preview-seat-grid" aria-hidden="true">
              {Array.from({ length: 18 }, (_, index) => (
                <i className={index === 7 || index === 8 ? "is-selected" : ""} key={index} />
              ))}
            </div>
          ) : (
            <div className="preview-data-card">
              <div className="preview-data-head"><i /> <span /><i /></div>
              <div className="preview-data-row"><i /><span /><b /></div>
              <div className="preview-data-row"><i /><span /><b /></div>
              <div className="preview-data-row"><i /><span /><b /></div>
              <div className="preview-chart" aria-hidden="true">
                {[32, 48, 39, 68, 54, 82, 62, 94, 73].map((height, index) => (
                  <i key={index} style={{ height: `${height}%` }} />
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default WorkImage;

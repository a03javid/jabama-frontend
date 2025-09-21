import "./DefiniteAccommodations.css";
import SwitchExample from "../SwitchExample/SwitchExample";
function DefiniteAccommodations() {
  return (
    <div className="definite-accommodations">
      <div className="definite-accommodations-container">
        <div className="definite-accommodations-display">
          {/* eslint-disable-next-line @next/next/no-img-element, jsx-a11y/alt-text */}
          <img src="/thunder.png/" />
          <div className="info">
            <p>اقامتگاه های آنی و قطعی</p>
            <span>
              برای رزرو نهایی این اقامتگاه نیازی به تایید از سمت میزبان نخواهید
              داشت و رزرو شما قطعی خواهد بود.
            </span>
          </div>
        </div>
        <SwitchExample />
      </div>
      <hr />
    </div>
  );
}
export default DefiniteAccommodations;

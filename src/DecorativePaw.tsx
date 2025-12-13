import pawGif from "./assets/paw.gif";

export default function DecorativePaw() {
  return (
    <div className="paw">
      <div className="speech">
        Best of Luck!
        <span />
      </div>
      <img src={pawGif} alt="paw" />
    </div>
  );
}

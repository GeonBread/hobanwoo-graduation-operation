import type { ShipStyle } from "../../../types";
import { sfx } from "../../../game/AudioSystem";
import "./hobanwooShipSelectPanel.css";

type HobanwooShipSelectPanelProps = {
  value: ShipStyle;
  onChange: (style: ShipStyle) => void;
  onClose: () => void;
};

type StyleOption = {
  id: ShipStyle;
  title: string;
  english: string;
  subtitle: string;
  detail: string;
  icon: string;
};

const STYLE_OPTIONS: StyleOption[] = [
  {
    id: "science",
    title: "이과",
    english: "SCIENCE",
    subtitle: "정밀 · 분석형",
    detail: "기어 · 원자 궤도 · 회로형 수식",
    icon: "⚛",
  },
  {
    id: "humanities",
    title: "문과",
    english: "HUMANITIES",
    subtitle: "서사 · 기록형",
    detail: "펼쳐진 책 · 한글 자모 · 말풍선",
    icon: "文",
  },
  {
    id: "arts",
    title: "예체능",
    english: "ARTS",
    subtitle: "리듬 · 표현형",
    detail: "팔레트 · 장구 · 축구공 · 발광 음표 빔",
    icon: "★",
  },
];

export function HobanwooShipSelectPanel({ value, onChange, onClose }: HobanwooShipSelectPanelProps) {
  const close = () => {
    sfx.uiClick();
    onClose();
  };

  return (
    <div className="hobanwooShipSelectDim" role="presentation" onMouseDown={onClose}>
      <section
        className="hobanwooShipSelectPanel"
        role="dialog"
        aria-modal="true"
        aria-label="무기 안내"
        onMouseDown={(event) => event.stopPropagation()}
      >
        <div className="hobanwooShipSelectHeader">
          <div>
            <div className="hobanwooShipSelectEyebrow">WEAPONS</div>
            <h2>무기 안내 <span>(Weapons)</span></h2>
          </div>
          <button type="button" onClick={close} className="hobanwooShipSelectClose">
            닫기 <span>(Close)</span>
          </button>
        </div>

        <p className="hobanwooShipSelectDescription">
          기본 무기는 이과탄입니다. 문과탄·예체능탄 아이템을 획득하면 해당 특수탄이 10초간 LV5로 적용됩니다.
        </p>

        <div className="hobanwooShipStyleGrid">
          {STYLE_OPTIONS.map((option) => (
            <div
              key={option.id}
              className={[
                "hobanwooShipStyleCard",
                `style-${option.id}`,
                option.id === "science" ? "selected" : "",
              ].filter(Boolean).join(" ")}
              aria-label={`${option.title}: ${option.id === "science" ? "기본 무기" : "아이템 획득 시 LV5, 10초"}`}
            >
              <span className="hobanwooShipStyleTopline">{option.english}</span>
              <span className="hobanwooShipStyleIcon">{option.icon}</span>
              <span className="hobanwooShipStyleTitle">{option.title}</span>
              <span className="hobanwooShipStyleSubtitle">{option.subtitle}</span>
              <span className="hobanwooShipStyleDetail">{option.detail}</span>
              <span className="hobanwooShipStyleLevel">{option.id === "science" ? "기본 무기 · LV 1 → LV 5" : "아이템 획득 · LV 5 · 10초"}</span>
              <span className="hobanwooShipStyleSelectedMark" aria-hidden="true">✓ 기본 무기</span>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

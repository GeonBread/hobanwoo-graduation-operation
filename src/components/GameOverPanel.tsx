import { Share2 } from "lucide-react";
import { useAppStore } from "../store";
import "./gameOverPanel.css";

interface GameOverPanelProps {
  onShare: () => void;
}

const GAME_OVER_ASSET_BASE = "/assets/common/ui";

export function GameOverPanel({ onShare }: GameOverPanelProps) {
  const { score, setGameState } = useAppStore();
  return (
    <div className="hobanwooGameOverRoot">
      <section className="hobanwooGameOverPanel" aria-label="게임 오버 결과">
        <img
          className="hobanwooGameOverPanelImage"
          src={`${GAME_OVER_ASSET_BASE}/panels/game-over-panel.png`}
          alt=""
          aria-hidden="true"
          draggable={false}
        />

        <div className="hobanwooGameOverContent">
          <div className="hobanwooGameOverScoreBlock">
            <div className="hobanwooGameOverScoreLabel">FINAL SCORE</div>
            <div className="hobanwooGameOverScore">
              {score.toString().padStart(6, "0")}
            </div>
          </div>

          <div className="hobanwooGameOverActionGrid">
            <ImageActionButton
              src={`${GAME_OVER_ASSET_BASE}/buttons/game-over-retry.png`}
              label="다시하기"
              onClick={() => setGameState("PLAYING")}
            />
            <ImageActionButton
              src={`${GAME_OVER_ASSET_BASE}/buttons/game-over-main-menu.png`}
              label="메인화면"
              onClick={() => setGameState("MENU")}
            />
            <button
              type="button"
              onClick={onShare}
              className="hobanwooGameOverShareButton"
            >
              <Share2 size={17} />
              공유하기
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function ImageActionButton({
  src,
  label,
  onClick,
}: {
  src: string;
  label: string;
  onClick: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="hobanwooGameOverImageButton"
      aria-label={label}
    >
      <img src={src} alt="" aria-hidden="true" draggable={false} />
    </button>
  );
}

import { getTileFriendlyName } from 'utils/mahjong';
import type { PlacedTile } from 'types';

interface MahjongTileProps {
  tile: PlacedTile;
  x: number;
  y: number;
  imageUrl?: string;
  active: boolean;
  hint: boolean;
  onClick: (tile: PlacedTile) => void;
}

export default function MahjongTile({
  tile,
  x,
  y,
  imageUrl,
  active,
  hint,
  onClick
}: MahjongTileProps) {
  return (
    <button
      onClick={() => onClick(tile)}
      className="mahjong-tile"
      style={{
        zIndex: 999 + tile.layer,
        top: y,
        left: x
      }}
    >
      <img
        draggable={false}
        src={imageUrl}
        alt={getTileFriendlyName(tile)}
        style={{ height: 64, position: 'absolute' }}
      />
      {(active || hint) && (
        <svg
          width={53}
          height={64}
          viewBox="0 0 53 64"
          style={{ zIndex: 10000 }}
        >
          <rect
            x={0}
            y={0}
            width={53}
            height={64}
            fill={active ? '#ff0000' : '#00ff00'}
            fillOpacity={0.4}
            stroke={active ? '#ff0000' : '#00ff00'}
            strokeWidth={2}
            rx={8}
          />
        </svg>
      )}
    </button>
  );
}

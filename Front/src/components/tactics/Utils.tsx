import { logs, TacticsShip } from "./ships";
import { TerrainData } from "./types";

export function TerrainInfo({ terrain }: { terrain?: TerrainData }) {
  return (
    <div className="terrain-info">
      <h3>{terrain?.name || "Espace"}</h3>
      <hr />
      <div>
        <strong>Protection : </strong> {terrain?.defense || 0}
      </div>
      <div>
        <strong>Absorbtion : </strong> {terrain?.attack || 0}
      </div>
      <div>
        <strong>Evasion : </strong> {terrain?.evasion || 0}
      </div>
      <div>
        <strong>Dommages/tour : </strong> {terrain?.damage || 0}
      </div>
      <div>
        <strong>Jet de pilotage : </strong> {terrain?.skill || 0}
      </div>
      <hr />
    </div>
  );
}

export function ShipInfo({ item }: { item?: TacticsShip }) {
  if (!item) return;
  return (
    <div className="item-info">
      <h3>{item?.name || "???"}</h3>
      <hr />
      <strong>{item.isPlayer ? "Allié" : "Ennemi"}</strong>
      <div>
        <strong>PV : </strong> {item.health}
      </div>
      <div>
        <strong>Armes : </strong> {item.data.attack}
      </div>
      <div>
        <strong>Boucliers : </strong> {item.data.defense}
      </div>
      <div>
        <strong>Agilité : </strong> {item.data.evasion}
      </div>
      <div>
        <strong>Agilité : </strong> {item.data.evasion}
      </div>
      <hr />
    </div>
  );
}

export function Console() {
  return (
    <div className="console">
      {logs.map((log, i) => (
        <div key={i}>{log}</div>
      ))}
    </div>
  );
}

export function ShipOnGrid({ ship }: { ship?: TacticsShip }) {
  if (!ship) return;
  return (
    <>
      <div
        className="health-bar"
        style={{ width: (ship.health / ship.maxHealth) * 100 + "%" }}
      ></div>
      <ship.icon color={ship.isPlayer ? "green" : "red"} className="item" />
    </>
  );
}

export function ShipInList({
  ship,
  onclick,
  className,
}: {
  ship: TacticsShip;
  onclick: React.MouseEventHandler<HTMLDivElement>;
  className: string;
}) {
  if (ship.health <= 0) return;
  return (
    <div className={"item " + className} onClick={onclick}>
      <ship.icon color={ship.isPlayer ? "green" : "red"} className="icon" />
      <div className="info">
        <div className={ship.isPlayer ? "green" : "red"}>{ship.name}</div>
        <div> Initiative : {Math.floor(ship.initiative * 100)}</div>
        <div> Coque : {Math.floor(ship.health)}</div>
      </div>
    </div>
  );
}

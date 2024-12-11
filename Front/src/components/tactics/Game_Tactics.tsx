import { useEffect, useState } from "react";
import { Tooltip } from "react-tooltip";
import {
  Ships,
  TacticsShip,
  ShipsData,
  Grid,
  Cell,
  TacticAction,
} from "./index.ts";
import {
  Console,
  ShipInfo,
  ShipInList,
  ShipOnGrid,
  TerrainInfo,
} from "./Utils.tsx";
import { Modal_Help } from "./Modal_Help.tsx";

function Game_Tactics({}) {
  const [ships, setShips] = useState<TacticsShip[]>([]);
  const [grid] = useState(new Grid(20, 20));
  const [action, setAction] = useState(TacticAction.Move);
  const [itemTurn, setItemTurn] = useState(-1);
  const [selectedShip, setSelectedShip] = useState<TacticsShip | undefined>();
  const [selectedCell, setSelectedCell] = useState(0);
  const [highlightedCells, setHightlightedCells] = useState<number[]>([]);
  const [help, setHelp] = useState(false);
  const selCell = grid.cells[selectedCell];

  useEffect(onStart, [grid]);
  useEffect(onSelectionChange, [action, selectedShip]);
  useEffect(onTurnChange, [itemTurn]);

  function onStart() {
    const data = ShipsData[Ships.Arrow];
    setShips(
      [
        new TacticsShip(5, 3, grid, data, true, data.name + " 1"),
        new TacticsShip(3, 5, grid, data, true, data.name + " 2"),
        new TacticsShip(14, 16, grid, data, false, data.name + " 3"),
        new TacticsShip(16, 14, grid, data, false, data.name + " 4"),
      ].sort((it1, it2) => it2.initiative - it1.initiative)
    );
    setItemTurn(0);
  }

  function onSelectionChange() {
    if (!action || !selectedShip?.isPlayer || ships[itemTurn] != selectedShip)
      return;

    function callback(cell: Cell) {
      return (
        (action == TacticAction.Move && !!cell.ship) ||
        (action == TacticAction.Missiles && cell.terrain?.name == "asteroids")
      );
    }

    if (selectedShip) {
      const index = grid.getIndex(selectedShip.x, selectedShip.y);
      highlight(index, selectedShip.ranges[action], callback);
      setSelectedCell(() => index);
    }
  }

  function onTurnChange() {
    const ship = ships[itemTurn];
    console.log(ship);
    if (ship?.isPlayer && ship.health > 0) onSelect(ship);
    else {
      ship?.AIExecute();
      setItemTurn(getNextShip);
    }
  }

  function onSelect(ship: TacticsShip) {
    if (ship != selectedShip) resetDisplay();
    setSelectedShip(ship);
  }

  function onCellClick(index: number) {
    setSelectedCell(index);
    const cellData = grid.cells[index];
    if (selectedShip && highlightedCells.includes(index))
      return execAction(index);
    if (cellData.ship) onSelect(cellData.ship);
    else resetDisplay();
  }

  function resetDisplay() {
    setAction(TacticAction.Move);
    setSelectedShip(undefined);
    setHightlightedCells([]);
  }

  function highlight(
    index: number,
    range: number,
    ignoreCallback: (cell: Cell) => boolean
  ) {
    const currCoord = grid.getCoords(index);
    const cells = grid.getCellsInRange(
      currCoord.x,
      currCoord.y,
      range,
      ignoreCallback
    );
    setHightlightedCells(cells);
  }

  function execAction(index: number) {
    const { x, y } = grid.getCoords(index);
    selectedShip?.execute(action, x, y);
    resetDisplay();
    endTurn();
  }

  function getNextShip(i: number) {
    return i >= ships.length - 1 ? 0 : i + 1;
  }

  function endTurn() {
    if (!selectedShip) return;
    selectedShip?.terrainDamage();
    if (selectedShip.health <= 0) {
      setShips(ships.filter((e) => e != selectedShip));
      selectedShip.cell.ship = undefined;
    }
    setItemTurn(getNextShip);
  }

  function Board() {
    return (
      <div
        className="terrain"
        style={{
          gridTemplateColumns: "repeat(20,40px)",
          gridTemplateRows: "repeat(20,40px)",
        }}
      >
        {grid.cells.map((content, i) => {
          const itemNow = ships ? ships[itemTurn] : 0;
          const turnCell = itemNow ? grid.getIndex(itemNow.x, itemNow.y) : null;
          let className = "cell ";

          if (selectedCell == i) className += "selected ";
          if (turnCell == i) className += "turn ";
          if (highlightedCells.includes(i)) className += "highlight ";
          return (
            <div
              key={i}
              className={className}
              onClick={() => onCellClick(i)}
              {...(content.tooltipData as any)}
            >
              {content.terrain?.icon && <img src={content.terrain.icon} />}
              <ShipOnGrid ship={content.ship} />
            </div>
          );
        })}
      </div>
    );
  }

  function ItemList() {
    return (
      <div className="item-list">
        {ships.map((it, i) => (
          <ShipInList
            className={
              (i == itemTurn ? "current " : "") +
              (it == selectedShip ? " selected" : "")
            }
            key={i}
            ship={it}
            onclick={() => onCellClick(grid.getIndex(it.x, it.y))}
          />
        ))}
      </div>
    );
  }

  function CellInfo() {
    return (
      <div className="selected-info">
        <button onClick={() => setHelp(true)}>Help</button>
        <TerrainInfo terrain={selCell?.terrain} />
        <ShipInfo item={selectedShip} />
        {ships && selCell?.ship == ships[itemTurn] && (
          <>
            <h4>ACTIONS</h4>
            <div className="actions">
              {selectedShip?.actions.map((action2, i) => (
                <button
                  key={i}
                  className={action == action2 ? "selected" : ""}
                  onClick={() => setAction(action2)}
                >
                  {action2}
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="tactics-wrapper">
      <div className="info">
        <CellInfo />
        <Console />
      </div>
      <Board />
      <div className="info">
        <ItemList />
      </div>
      <Tooltip
        id="item-info"
        noArrow={true}
        place="right"
        delayShow={500}
        render={({ content }) => (
          <TerrainInfo terrain={JSON.parse(content as string)} />
        )}
      />
      {help && <Modal_Help clean={() => setHelp(false)} />}
    </div>
  );
}

export default Game_Tactics;

import { useEffect, useState } from "react";
import { Tooltip } from 'react-tooltip'
import Grid, { GameItem, gameItemsData } from "../../scripts/tactics_tools";
import { useForceUpdate } from "../../scripts/tools";

let items;
const logs = [];

function Game_Tactics({ }) {
  const [grid] = useState(new Grid(20, 20));
  const [action, setAction] = useState(null);
  const [itemTurn, setItemTurn] = useState(0);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedCell, setSelectedCell] = useState(null);
  const [highlightedCells, setHightlightedCells] = useState([]);
  const fu = useForceUpdate();
  const selCell = grid.cells[selectedCell];


  useEffect(() => {
    items = [
      new GameItem(5, 3, grid, gameItemsData.Arrow, true),
      new GameItem(3, 5, grid, gameItemsData.Arrow, true),
      new GameItem(14, 16, grid, gameItemsData.Arrow, false),
      new GameItem(16, 14, grid, gameItemsData.Arrow, false)
    ].sort((it1, it2) => it2.initiative - it1.initiative);
    fu();
  }, [grid]);

  useEffect(() => {
    if (!action) return;

    function callback(cell) {
      return (
        (action == "Move" && cell.item) ||
        (action == "Missiles" && cell.terrain?.name == "asteroids")
      )
    }

    const index = grid.getIndex(selectedItem.x, selectedItem.y)
    highlight(index, selectedItem.ranges[action], callback);
  }, [action]);

  useEffect(() => {
    const item = items[itemTurn];
    if (item?.isPlayer && item.health > 0) select(item);
    else {
      item?.AIExecute();
      setItemTurn(nextItem);
    }
  }, [itemTurn]);

  function nextItem(i) {
    return i >= items.length - 1 ? 0 : i + 1;
  }

  function select(item) {
    if (item != selectedItem) resetDisplay();
    if (item.isPlayer && items[itemTurn] == item && !action) setAction(item.actions[0])
    setSelectedItem(item);
  }

  function resetDisplay() {
    setAction(null);
    setSelectedItem(null);
    setHightlightedCells([]);
  }

  function highlight(index, range, ignoreCallback) {
    const currCoord = grid.getCoords(index);
    const cells = grid.getCellsInRange(currCoord.x, currCoord.y, range, ignoreCallback);
    setHightlightedCells(cells);
  }

  function execAction(index) {
    const { x, y } = grid.getCoords(index);
    selectedItem.execute(action, x, y);
    resetDisplay();
    endTurn();
  }

  function endTurn() {
    selectedItem.terrainDamage();
    if (selectedItem.health <= 0) {
      items = items.filter(e => e != selectedItem);
      selectedItem.cell.item = null;
    }
    setItemTurn(nextItem);
  }

  function onCellClick(index) {
    setSelectedCell(index);
    const cellData = grid.cells[index];
    if (selectedItem && highlightedCells.includes(index)) return execAction(index);
    if (cellData.item) select(cellData.item);
    else resetDisplay();
  }

  function TerrainInfo({ terrain }) {
    return <div className="terrain-info">
      <strong>{terrain?.name || "Espace"}</strong>
      <hr />
      <div><strong>Protection : </strong> {terrain?.defense || 0}</div>
      <div><strong>Absorbtion : </strong> {terrain?.attack || 0}</div>
      <div><strong>Evasion : </strong> {terrain?.evasion || 0}</div>
      <div><strong>Dommages/tour : </strong> {terrain?.damage || 0}</div>
      <div><strong>Jet de pilotage : </strong> {terrain?.skill || 0}</div>
    </div>
  }

  function ItemInfo({item}) {
    if(!item) return;
    return <div className="item-info">
      <strong>{item?.name || "???"}</strong>
      <hr />
      <strong>{item.isPlayer ? "Allié" : "Ennemi"}</strong>
      <div><strong>PV : </strong> {item.health}</div>
      <div><strong>Armes : </strong> {item.data.attack}</div>
      <div><strong>Boucliers : </strong> {item.data.defense}</div>
      <div><strong>Agilité : </strong> {item.data.evasion}</div>
      <div><strong>Agilité : </strong> {item.data.evasion}</div>
    </div>
  }

  function CellInfo() {
    return <div className="selected-info">
      <TerrainInfo terrain={selCell?.terrain} />
      <ItemInfo item={selectedItem} />
      {
        items && selCell?.item == items[itemTurn] &&
        <>
          <h4>ACTIONS</h4>
          <div className="actions">
            {
              selectedItem.actions.map((action2, i) =>
                <button key={i} className={action == action2 ? "selected" : ""} onClick={() => setAction(action2)}>{action2}</button>
              )
            }
          </div>
        </>
      }
    </div>
  }

  function Console() {
    return <div className="console">
      {
        logs.map((log, i) =>
          <div key={i}>{log}</div>
        )
      }
    </div>
  }

  function Board() {
    return <div className="terrain" style={{ gridTemplateColumns: "repeat(20,40px)", gridTemplateRows: "repeat(20,40px)" }}>
      {
        grid.cells.map((content, i) => {
          const tooltipData = content.terrain ? {
            "data-tooltip-id": "item-info",
            "data-tooltip-float": true,
            "data-tooltip-position-strategy": "fixed",
            "data-tooltip-content": JSON.stringify(content.terrain),
            "data-tooltip-place": "right",
            "data-tooltip-offset": "20",
          } : {}
          const itemNow = items ? items[itemTurn] : 0;
          const turnCell = itemNow ? grid.getIndex(itemNow.x, itemNow.y) : null;
          return <div
            key={i}
            className={
              "cell " +
              (
                selectedCell == i ||
                  turnCell == i
                  ? " selected"
                  : highlightedCells.includes(i)
                    ? " highlight"
                    : ""
              )
            }
            onClick={() => onCellClick(i)}
            {...tooltipData}
          >
            {
              content.terrain?.icon && <img
                src={content.terrain.icon}
              />
            }
            {
              content.item &&
              <content.item.reactElement />
            }
          </div>
        })
      }
    </div>
  }

  function ItemList() {
    return <div className="item-list">
      {
        items?.map((it, i) =>
          <ItemInList
            className={(i == itemTurn ? "current " : "") + (it == selectedItem ? " selected" : "")}
            key={i}
            data={it}
            onclick={() => onCellClick(grid.getIndex(it.x, it.y))}
          />
        )
      }
    </div>
  }

  return <div className="tactics-wrapper">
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
      render={({ content }) => <TerrainInfo terrain={JSON.parse(content)} />}
    />
  </div>
}

function ItemOnBoard(data) {
  if (!data.name) return;
  return <>
    <div className="health-bar" style={{ width: (data.health / data.maxHealth * 100) + "%" }}></div>
    <data.icon color={data.isPlayer ? "green" : "red"} className="item" />
  </>
}

function ItemInList({ data, onclick, className }) {
  if (data.health <= 0) return;
  return <div className={"item " + className} onClick={onclick}>
    <div className={data.isPlayer ? "green" : "red"}>{data.name}</div>
    <div> Initiative : {Math.floor(data.initiative * 100)}</div>
  </div>
}

export default Game_Tactics;
export { ItemOnBoard, logs }
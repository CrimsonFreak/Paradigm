import { useEffect, useState } from "react";
import { Tooltip } from 'react-tooltip'
import Grid, { GameItem, gameItemsData } from "./scripts/tactics_tools";
import { useForceUpdate } from "./scripts/tools";

let items;

function Game_Tactics({ }) {
  const [grid] = useState(new Grid(20, 20));
  const [action, setAction] = useState(null);
  const [itemTurn, setItemTurn] = useState(0);
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedCell, setSelectedCell] = useState(null);
  const [highlightedCells, setHightlightedCells] = useState([]);
  const fu = useForceUpdate();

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
    if (item.isPlayer) {
      setSelectedItem(item);
      return;
    };
    item.AIExecute();
    setItemTurn(i => i == items.length - 1 ? 0 : i + 1);
  }, [itemTurn]);

  function resetDisplay() {
    setAction(null);
    setSelectedCell(null);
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
    setItemTurn(i => i == items.length - 1 ? 0 : i + 1);
  }

  function onCellClick(index) {
    if (selectedItem && highlightedCells.includes(index)) return execAction(index);

    const cellData = grid.cells[index];
    if (cellData.item) {
      if (cellData.item != selectedItem) resetDisplay();
      if (!action && cellData.item.isPlayer) setAction(cellData.item.actions[0])
      setSelectedCell(index);
      setSelectedItem(cellData.item);
    }
    else resetDisplay();
  }

  function ItemInfo() {

    return <div className="selected-info" style={{ visibility: selectedItem ? "visible" : "hidden" }}>
      {
        selectedItem &&
        Object.entries(selectedItem).map(([key, value], i) => {
          const t = typeof value;
          if (["object", "function"].includes(t)) return;
          return <div><strong>{key}: </strong>{value?.toString()}</div>
        })
      }
      {
        selectedItem?.actions &&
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
          return <div
            key={i}
            className={
              "cell " +
              (
                selectedCell == i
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

  function renderTooltip({ content }) {
    if (!content) return;
    else content = JSON.parse(content);
    return <div>
      {
        Object.entries(content).map(([key, val], i) => {
          return <div key={i}>
            <span><strong>{key}:</strong> </span>
            <span>{val}</span>
          </div>
        })
      }
    </div>

  }

  return <div className="tactics-wrapper">
    <ItemInfo />
    <Board />
    <ItemList />
    <Tooltip
      id="item-info"
      noArrow={true}
      place="right"
      delayShow={500}
      render={renderTooltip}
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
export { ItemOnBoard }
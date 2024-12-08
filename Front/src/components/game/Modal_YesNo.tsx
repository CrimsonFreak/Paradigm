import translation from "../../translations";

function Modal_YesNo({ callback, clear, yesText, noText }: any) {
  return <div className="modal-wrapper" onClick={clear}>
  <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <button onClick={() => callback(null)}>
        {yesText || "Ok"}
      </button>
      <button onClick={clear}>
        {noText || translation.menu_back}
      </button>
    </div>
  </div>
}

export default Modal_YesNo;
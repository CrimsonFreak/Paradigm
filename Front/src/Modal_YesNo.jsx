
function Modal_YesNo({ callback, clear, yesText, noText }) {
  return <div className="modal-wrapper" onClick={clear}>
  <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      <button onClick={() => callback(null)}>
        {yesText || "Ok"}
      </button>
      <button onClick={clear}>
        {noText || "Retour"}
      </button>
    </div>
  </div>
}

export default Modal_YesNo;
import {createPortal} from 'react-dom'
import './Modal.css'

function Modal({ open, children , theme}) {

    const modalTheme = {
        backgroundColor: theme ? '#242424' :'rgba(255, 255, 255)',
        color: theme ? 'rgba(255, 255, 255)' : '#242424',
        border:theme ? '3px solid rgba(255, 255, 255)' : '3px solid #242424',
    }

  if (!open) return null; 
  return createPortal(
    <div className="overlay">
    <div style={modalTheme} className="modal-backdrop">
      <div className="modal-content">
        {children}
      </div>
    </div>
    </div>,
    document.getElementById('portal') 
  );
}

export default Modal;
<div id="portal"></div>
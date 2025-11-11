import { createPortal } from "react-dom";
import './Modal.css'

interface ModalProps {
    children: React.ReactNode,
    onClose: () => void,
    active: boolean
}

const Modal = ({children, onClose, active}: ModalProps) => {
    return createPortal(
        <div className='modal' onClick={onClose}>
            <div className="modal-content" onClick={e => e.stopPropagation()}>
                {children}
            </div>
        </div>,
        document.body
    );
}

export default Modal;
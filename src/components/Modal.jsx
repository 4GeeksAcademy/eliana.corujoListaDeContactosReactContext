// ./src/components/Modal.jsx
import React from 'react';
import PropTypes from 'prop-types';

const Modal = ({ show, title, body, confirmText, onClose, onConfirm }) => {
    if (!show) {
        return null;
    }

    // Usaremos las clases de Bootstrap para el Modal
    return (
        <div 
            className="modal fade show" 
            style={{ display: 'block', backgroundColor: 'rgba(0, 0, 0, 0.5)' }} 
            tabIndex="-1"
            onClick={onClose} // Cerrar al hacer click fuera
        >
            <div className="modal-dialog" onClick={(e) => e.stopPropagation()}>
                <div className="modal-content">
                    <div className="modal-header">
                        <h5 className="modal-title">{title}</h5>
                        <button type="button" className="btn-close" aria-label="Close" onClick={onClose}></button>
                    </div>
                    <div className="modal-body">
                        <p>{body}</p>
                    </div>
                    <div className="modal-footer">
                        <button type="button" className="btn btn-secondary" onClick={onClose}>
                            Cancelar
                        </button>
                        <button type="button" className="btn btn-danger" onClick={onConfirm}>
                            {confirmText}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

Modal.propTypes = {
    show: PropTypes.bool.isRequired,
    title: PropTypes.string.isRequired,
    body: PropTypes.node.isRequired,
    confirmText: PropTypes.string,
    onClose: PropTypes.func.isRequired,
    onConfirm: PropTypes.func.isRequired,
};

Modal.defaultProps = {
    confirmText: "Aceptar",
};

export default Modal;
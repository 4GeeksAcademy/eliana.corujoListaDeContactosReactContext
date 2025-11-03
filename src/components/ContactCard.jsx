// ./src/components/ContactCard.jsx
import React from "react";
import { Link } from "react-router-dom"; // Necesario para el botón de editar
import PropTypes from "prop-types"; // Siempre bueno usar PropTypes

// Este componente recibe el objeto 'contact' y un 'onDelete' handler como props
const ContactCard = ({ contact, onDelete, onEdit }) => {
    return (
        <div className="card mb-3 shadow-sm">
            <div className="card-body d-flex align-items-center p-3">
                
                {/* Imagen del Contacto - Usamos UI-Avatars */}
                <img 
                    src={`https://ui-avatars.com/api/?name=${contact.full_name}&background=random&size=100`}
                    className="rounded-circle me-4 flex-shrink-0" 
                    alt={contact.full_name} 
                    style={{ width: '80px', height: '80px', objectFit: 'cover' }}
                />
                
                {/* Información del Contacto */}
                <div className="flex-grow-1">
                    <h5 className="card-title mb-1 text-primary">{contact.full_name}</h5>
                    <p className="card-text mb-0 text-secondary"><i className="fas fa-map-marker-alt me-2"></i>{contact.address}</p>
                    <p className="card-text mb-0 text-secondary"><i className="fas fa-phone me-2"></i>{contact.phone}</p>
                    <p className="card-text text-secondary"><i className="fas fa-envelope me-2"></i>{contact.email}</p>
                </div>
                
                {/* Botones de Acción */}
                <div className="ms-auto d-flex flex-column align-items-center">
                    {/* Botón de Editar */}
                    <button 
                        className="btn btn-outline-primary btn-sm mb-2"
                        // Aquí usaremos la función onEdit (Pasos posteriores)
                        onClick={() => onEdit(contact.id)}
                    >
                        <i className="fas fa-pencil-alt"></i> Editar
                    </button>
                    
                    {/* Botón de Eliminar */}
                    <button 
                        className="btn btn-outline-danger btn-sm"
                        // Aquí usaremos la función onDelete (Pasos posteriores)
                        onClick={() => onDelete(contact.id)}
                    >
                        <i className="fas fa-trash-alt"></i> Eliminar
                    </button>
                </div>
            </div>
        </div>
    );
};

ContactCard.propTypes = {
    contact: PropTypes.object.isRequired,
    onDelete: PropTypes.func.isRequired,
    onEdit: PropTypes.func.isRequired,
};

export default ContactCard;
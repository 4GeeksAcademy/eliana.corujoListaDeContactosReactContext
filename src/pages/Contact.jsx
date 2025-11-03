// ./src/js/pages/Contact.jsx (Código Modificado)
import React, { useEffect, useState } from "react"; // Importamos useState
import { Link, useNavigate } from "react-router-dom";
import useGlobalReducer from "../hooks/useGlobalReducer";
import ContactCard from "../components/ContactCard";
import Modal from "../components/Modal";

const Contact = () => {
    const { store, actions } = useGlobalReducer();
    const navigate = useNavigate();
    
    // Estados para controlar el modal
    const [showModal, setShowModal] = useState(false);
    const [contactToDeleteId, setContactToDeleteId] = useState(null);

    // Función que se llama desde ContactCard para iniciar la eliminación
    const handleDelete = (contactId) => {
        setContactToDeleteId(contactId); // Guardamos el ID a eliminar
        setShowModal(true); // Abrimos el modal
    };

    // Función que se llama cuando el usuario CONFIRMA en el modal
    const confirmDelete = async () => {
        setShowModal(false); // Cerramos el modal
        if (contactToDeleteId) {
            const success = await actions.deleteContact(contactToDeleteId);
            if (!success) {
                alert("Error al eliminar el contacto.");
            }
            setContactToDeleteId(null); // Limpiamos el ID
        }
    };
    
    // Función para manejar la edición (sin cambios, solo se incluye para claridad)
    const handleEdit = (contactId) => {
        navigate(`/add-contact/${contactId}`);
    };
    
    // Carga Inicial de Contactos
    useEffect(() => {
        actions.getContacts(); 
    }, []); 

    // Buscar el nombre del contacto para el cuerpo del modal
    const contactName = store.contacts.find(c => c.id === contactToDeleteId)?.full_name || 'este contacto';

    return (
        <div className="container mt-4">
            {/* Botón y Título */}
            <div className="d-flex justify-content-end mb-3">
                <Link to="/add-contact" className="btn btn-success">
                    <i className="fas fa-plus me-2"></i>Add new contact
                </Link>
            </div>
            
            <h1 className="text-center mb-4">Lista de Contactos</h1>

            {/* Mapeo de contactos */}
            {store.contacts.length === 0 ? (
                <div className="alert alert-info text-center">
                    <i className="fas fa-info-circle me-2"></i> No hay contactos en esta agenda.
                </div>
            ) : (
                store.contacts.map(contact => (
                    <ContactCard 
                        key={contact.id} 
                        contact={contact} 
                        onDelete={handleDelete} // Pasa la función de inicio de eliminación
                        onEdit={handleEdit}     
                    />
                ))
            )}
            
            {/* Componente Modal */}
            <Modal
                show={showModal}
                title="Confirmar eliminación"
                body={`¿Estás seguro de que quieres eliminar a ${contactName}? Esta acción no se puede deshacer.`}
                confirmText="Eliminar"
                onClose={() => setShowModal(false)} // Función para cerrar el modal
                onConfirm={confirmDelete} // Función que llama a la acción DELETE
            />
        </div>
    );
};

export default Contact;
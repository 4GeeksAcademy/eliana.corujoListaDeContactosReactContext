// ./src/js/pages/AddContact.jsx (Código Modificado)
import React, { useState, useEffect } from "react";
import { Link, useNavigate, useParams } from "react-router-dom"; 
import useGlobalReducer from "../../hooks/useGlobalReducer"; 

const AddContact = () => {
    const navigate = useNavigate();
    const { contactId } = useParams(); // Hook para obtener el parámetro de la URL
    const { store, actions } = useGlobalReducer(); // Accedemos al store y acciones
    
    const isEditing = contactId !== undefined; // Detecta si estamos en modo edición

    const initialContactState = {
        full_name: "",
        email: "",
        phone: "",
        address: "",
    };

    const [contact, setContact] = useState(initialContactState);

    // Lógica para cargar los datos del contacto si estamos editando
    useEffect(() => {
        if (isEditing) {
            // Buscamos el contacto en la lista del store
            const contactToEdit = store.contacts.find(c => c.id === parseInt(contactId));
            
            if (contactToEdit) {
                // Si lo encontramos, precargamos el estado local del formulario
                setContact({
                    full_name: contactToEdit.full_name,
                    email: contactToEdit.email,
                    phone: contactToEdit.phone,
                    address: contactToEdit.address,
                });
            } else if (store.contacts.length > 0) {
                 // Si no lo encontramos pero el store ya cargó (para evitar loop infinito)
                 // Opcional: podrías navegar a 404 o a la lista de contactos
                 console.error("Contacto no encontrado para edición.");
                 navigate("/");
            }
        }
    }, [contactId, store.contacts, isEditing, navigate]); 
    // Dependencias: contactId para la URL, store.contacts para asegurar que cargaron, etc.

    const handleChange = (e) => {
        // ... (Tu función handleChange existente)
        const { name, value } = e.target;
        setContact(prevContact => ({
            ...prevContact,
            [name]: value, 
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        let success = false;
        
        if (isEditing) {
            // Llamar a la acción de ACTUALIZAR
            success = await actions.updateContact(parseInt(contactId), contact);
        } else {
            // Llamar a la acción de CREAR
            // La API requiere una propiedad `agenda_slug` si la pasas en el body, aunque ya la mandamos en la URL de la acción.
            // Para simplificar, asumimos que el store ya maneja el slug.
            success = await actions.createContact(contact);
        }

        if (success) {
            // Si la operación fue exitosa, navegamos de vuelta a la lista
            navigate("/");
        } else {
            alert(`Error al ${isEditing ? 'actualizar' : 'crear'} el contacto.`);
        }
    };

    return (
        <div className="container mt-5">
            <h1 className="text-center mb-4">{isEditing ? "Edit contact" : "Add a new contact"}</h1>
            {/* ... (El resto del formulario es el mismo) ... */}
            <form onSubmit={handleSubmit}>
                {/* Los inputs son los mismos, solo el valor viene del estado local `contact` */}
                {/* Full Name Input */}
                <div className="mb-3">
                    <label htmlFor="full_name" className="form-label">Full Name</label>
                    <input
                        type="text"
                        className="form-control"
                        id="full_name"
                        name="full_name"
                        placeholder="Full Name"
                        value={contact.full_name}
                        onChange={handleChange}
                        required
                    />
                </div>
                {/* Email Input */}
                <div className="mb-3">
                    <label htmlFor="email" className="form-label">Email</label>
                    <input
                        type="email"
                        className="form-control"
                        id="email"
                        name="email"
                        placeholder="Enter email"
                        value={contact.email}
                        onChange={handleChange}
                        required
                    />
                </div>
                {/* Phone Input */}
                <div className="mb-3">
                    <label htmlFor="phone" className="form-label">Phone</label>
                    <input
                        type="tel"
                        className="form-control"
                        id="phone"
                        name="phone"
                        placeholder="Enter phone"
                        value={contact.phone}
                        onChange={handleChange}
                        required
                    />
                </div>
                {/* Address Input */}
                <div className="mb-3">
                    <label htmlFor="address" className="form-label">Address</label>
                    <input
                        type="text"
                        className="form-control"
                        id="address"
                        name="address"
                        placeholder="Enter address"
                        value={contact.address}
                        onChange={handleChange}
                        required
                    />
                </div>

                {/* Save Button con texto dinámico */}
                <button type="submit" className="btn btn-primary w-100 mt-3">
                    {isEditing ? "Update" : "Save"}
                </button>
            </form>
            
            {/* Back Link */}
            <Link to="/" className="d-block text-center mt-3">
                or get back to contacts
            </Link>
        </div>
    );
};

export default AddContact;
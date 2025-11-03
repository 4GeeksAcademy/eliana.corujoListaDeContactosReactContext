// ./src/store.js

const getState = ({ setStore, getStore, getActions }) => {
    return {
        store: {
            contacts: [], // Estado inicial para almacenar la lista de contactos
            agendaSlug: "my_super_agenda", // Slug de la agenda que usarás
        },
        actions: {
        createContact: async (contactData) => {
        const store = getStore();
        const API_URL = "https://playground.4geeks.com/contact/agendas/";

        try {
            const response = await fetch(`${API_URL}${store.agendaSlug}/contacts`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(contactData)
            });

            if (!response.ok) {
                // Aquí podrías manejar errores de validación de la API
                throw new Error(`Error al crear contacto: ${response.statusText}`);
            }

            // Opcional: obtener el ID del nuevo contacto si lo devuelve la API
            const newContact = await response.json(); 
            console.log("Contacto creado exitosamente:", newContact);

            // Refrescar la lista de contactos para que se actualice la vista
            await getActions().getContacts(); 
            return true; // Éxito
            
        } catch (error) {
            console.error("Hubo un problema al crear el contacto:", error);
            return false; // Fallo
        }
    },

    // Acción para ACTUALIZAR un contacto existente (PUT)
    updateContact: async (contactId, updatedContactData) => {
        const store = getStore();
        const API_URL = "https://playground.4geeks.com/contact/contacts/";
        
        try {
            const response = await fetch(`${API_URL}${contactId}`, {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(updatedContactData)
            });

            if (!response.ok) {
                throw new Error(`Error al actualizar contacto: ${response.statusText}`);
            }

            const data = await response.json(); 
            console.log("Contacto actualizado exitosamente:", data);

            // Refrescar la lista de contactos para que se actualice la vista
            await getActions().getContacts(); 
            return true; // Éxito

        } catch (error) {
            console.error("Hubo un problema al actualizar el contacto:", error);
            return false; // Fallo
        }
    },
    deleteContact: async (contactId) => {
        const API_URL = "https://playground.4geeks.com/contact/contacts/";
        
        try {
            const response = await fetch(`${API_URL}${contactId}`, {
                method: 'DELETE',
            });

            if (!response.ok) {
                // El código de éxito para DELETE es a menudo 204 No Content, pero la API puede retornar 200/204.
                // Si la respuesta no es 'ok' (por ejemplo, 404 si no existe), lanzamos un error.
                throw new Error(`Error al eliminar contacto: ${response.statusText}`);
            }

            console.log(`Contacto ${contactId} eliminado exitosamente.`);

            // Refrescar la lista de contactos para que se actualice la vista
            await getActions().getContacts(); 
            return true; // Éxito
            
        } catch (error) {
            console.error("Hubo un problema al eliminar el contacto:", error);
            return false; // Fallo
        }
    },
        }
    };
};

export default getState;
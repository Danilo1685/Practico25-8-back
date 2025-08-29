import { useUserContext } from '../../context/UserContext';
import { AuthContext } from '../../context/AuthContext';
import { exportToPDF } from '../../utils/ExportToPdf';
import { Link } from 'react-router-dom';
import { DataTable } from 'primereact/datatable';  
import { Column } from 'primereact/column';        
import { Button } from 'primereact/button';   
import { useContext } from 'react';

export default function UsersView() {
  const { users, deleteUser, editUser, loading, error } = useUserContext();
  const { user: currentUser } = useContext(AuthContext);

  const handleExport = () => {
    exportToPDF(users, 'Usuarios', ['nombre', 'email', 'edad', 'rol']);
  };

  const handleChangeRole = (id, rol) => {
    editUser(id, { rol });
  };

  return (
    <div>
      <h2>👤 Lista de Usuarios 👤</h2>

      {currentUser?.rol === 'admin' && (
        <Link to="/usuarios/crear">
          <Button label="Crear nuevo usuario" icon="pi pi-plus" className="p-button-rounded p-button-success" />
        </Link>
      )}

      <Link to="/">
        <Button label="Volver al inicio" icon="pi pi-home" className="p-button-rounded p-button-secondary" />
      </Link>
      
      <Button label="Exportar PDF" icon="pi pi-file-pdf" className="p-button-rounded p-button-warning" onClick={handleExport} />

      {loading && <p>Cargando usuarios...</p>}
      {error && <p style={{ color: 'red' }}>{error}</p>}

      <DataTable value={Array.isArray(users) ? users : []} paginator={false} className="p-datatable-sm p-shadow-2 mt-4">
        <Column field="nombre" header="Nombre" />
        <Column field="email" header="Email" />
        <Column field="edad" header="Edad" />
        <Column field="rol" header="Rol" />

        <Column 
          header="Acciones" 
          body={(rowData) => (
            <>
              {currentUser?.rol === 'admin' && (
                <select 
                  defaultValue={rowData.rol} 
                  onChange={e => handleChangeRole(rowData.id, e.target.value)}
                  className="mr-2"
                >
                  <option value="cliente">Cliente</option>
                  <option value="admin">Admin</option>
                  <option value="moderador">Moderador</option>
                </select>
              )}

              <Link to={`/usuarios/editar/${rowData.id}`}>
                <Button label="Editar" icon="pi pi-pencil" className="p-button-rounded p-button-info mr-2" />
              </Link>

              {currentUser?.rol === 'admin' && (
                <Button 
                  label="Eliminar" 
                  icon="pi pi-trash" 
                  className="p-button-rounded p-button-danger" 
                  onClick={() => deleteUser(rowData.id)} 
                />
              )}
            </>
          )}
        />
      </DataTable>
    </div>
  );
}

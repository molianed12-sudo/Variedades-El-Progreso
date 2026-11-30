import { createContext, useContext, useState } from 'react';

const ContextoTienda = createContext();

export const ProveedorTienda = ({ children }) => {
  const [usuario, setUsuario] = useState(null);

  const iniciarSesion = (datosUsuario) => {
    setUsuario(datosUsuario);
  };

  const cerrarSesion = () => {
    setUsuario(null);
  };

  return (
    <ContextoTienda.Provider value={{ 
      usuario, 
      iniciarSesion, 
      cerrarSesion,
      moneda: 'COP $'
    }}>
      {children}
    </ContextoTienda.Provider>
  );
};

export const usarTienda = () => useContext(ContextoTienda);

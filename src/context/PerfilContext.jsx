import { createContext, useState, useContext } from "react";

const PerfilContext = createContext(null);

export function PerfilProvider({children}){

    const [perfil, setPerfil] = useState({
        name: 'Akali',
        imageUrl: 'https://img.redbull.com/images/c_crop,x_304,y_0,h_717,w_574/c_fill,w_450,h_600/q_auto,f_auto/redbullcom/2019/04/02/c5bb88c2-e9e2-4eb6-a01f-976d66600195/lol-akali',
        imageSize: 90
    }) 

    const actualizarPerfil = (nuevosDatos) => {
        setPerfil((prevPerfil) => ({
            ...prevPerfil,
            ...nuevosDatos
        }));

    };

    return (
        <PerfilContext.Provider value={{ perfil, actualizarPerfil }}>
            {children}
        </PerfilContext.Provider>
    );

}

export function usePerfil(){
    const context = useContext(PerfilContext);
    if(!context){
        throw new Error('usePerfil debe ser usado dentro de PerfilProvider');
    }
    return context;
}
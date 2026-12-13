import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import RegistroEvento from './RegistroEvento'
import Baja from './Baja'
import Conservar from './Conservar'
import Privacidad from './Privacidad'
import AvisoLegal from './AvisoLegal'
import Condiciones from './Condiciones'
import AltaCliente from './AltaCliente'

// /alta/<token> → formulario de alta de cliente;
// /baja/<código> → baja de comunicaciones; /conservar/<código> → conservar los datos de contacto;
// /privacidad → política de privacidad; /aviso-legal → aviso legal (art. 10 LSSI); /condiciones → condiciones de venta y reclamaciones;
// cualquier otra ruta → formulario (el primer tramo es el evento)
const tramos = window.location.pathname.split('/').filter(Boolean)
const ruta = tramos[0]?.toLowerCase()

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {ruta === 'alta' ? <AltaCliente token={tramos[1]} />
      : ruta === 'baja' ? <Baja token={tramos[1]} />
      : ruta === 'conservar' ? <Conservar token={tramos[1]} />
      : ruta === 'privacidad' ? <Privacidad />
      : ruta === 'aviso-legal' ? <AvisoLegal />
      : ruta === 'condiciones' ? <Condiciones />
      : <RegistroEvento />}
  </StrictMode>,
)

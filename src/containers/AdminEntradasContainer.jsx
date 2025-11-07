import React, { useEffect, useRef, useState } from 'react'
import { Toast } from 'primereact/toast'
import AppToolbar from '../components/AppToolbar'
import EntradaForm from '../components/EntradaForm'
import EntradasTable from '../components/EntradasTable'
import EmptyState from '../components/EmptyState'

import { getEntradas, createEntrada, deleteAllEntradas } from '../services/EntradasService'

function EntradasAdminContainer() {
  const toast = useRef(null)
  const [entradas, setEntradas] = useState([])

  useEffect(() => {
    setEntradas(getEntradas())
  }, [])

  const handleCreateEntrada = (entrada) => {
    createEntrada(entrada)
    setEntradas(getEntradas())

    toast.current?.show({
      severity: 'success',
      summary: 'Entrada registrada',
      detail: 'La compra se ha registrado correctamente.',
      life: 3000,
    })
  }

  return (
    <>
      <Toast ref={toast} />
      <AppToolbar />

      <div className="container mt-4">
        <div className="row">
        
          <div className="col-md-5">
            <EntradaForm onCreateEntrada={handleCreateEntrada} />
          </div>

          <div className="col-md-1">
            {entradas.length > 0 ? (
              <EntradasTable entradas={entradas} />
            ) : (
              <EmptyState
                title="No hay entradas registradas"
                contenido="Use el formulario para registrar la primera compra."
              />
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default EntradasAdminContainer

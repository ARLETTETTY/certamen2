import React, { useState } from 'react'
import { Panel } from 'primereact/panel'
import { Dropdown } from 'primereact/dropdown'
import { SelectButton } from 'primereact/selectbutton'
import { InputNumber } from 'primereact/inputnumber'
import { InputText } from 'primereact/inputtext'
import { ListBox } from 'primereact/listbox'
import { Button } from 'primereact/button'

function EntradaForm({ onCreateEntrada = (entrada) => {} }) {
  const [dia, setDia] = useState(null)
  const [metodoPago, setMetodoPago] = useState('Efectivo')
  const [cantidadEntrada, setCantidadEntrada] = useState(1)
  const [ciudad, setCiudad] = useState('')
  const [pelicula, setPelicula] = useState(null)
  const [mensajeError, setMensajeError] = useState('') // para mostrar errores simples

  const diasSemana = [
    { name: 'Lunes' },
    { name: 'Martes' },
    { name: 'Miércoles' },
    { name: 'Jueves' },
    { name: 'Viernes' },
  ]

  const tiposPago = ['Efectivo', 'Tarjeta']

  const peliculas = [
    { name: 'Wifi Ralph' },
    { name: 'Dragon Ball Super Broly' },
    { name: 'Casanueces' },
    { name: 'El Grinch' },
  ]

  const handleClick = () => {
    if (!dia) {
      setMensajeError('Debe seleccionar un día.')
      return
    }
    if (!ciudad.trim()) {
      setMensajeError('Este campo es obligatorio.')
      return
    }
    if (!pelicula) {
      setMensajeError('Debe seleccionar una película.')
      return
    }
    if (!cantidadEntrada || cantidadEntrada <= 0) {
      setMensajeError('La cantidad debe ser mayor a 0.')
      return
    }

    setMensajeError('')

    const entrada = {
      dia: dia.name,
      metodoPago,
      cantidad: cantidadEntrada,
      ciudad: ciudad.trim(),
      pelicula: pelicula.name,
    }

    onCreateEntrada(entrada)

    setDia(null)
    setMetodoPago('Efectivo')
    setCantidadEntrada(1)
    setCiudad('')
    setPelicula(null)
  }

  return (
    <Panel header="Comprar Entrada">
      <div className="mb-3">
        <label htmlFor="dia-select" className="mb-1">
          Día
        </label>
        <Dropdown
          id="dia-select"
          value={dia}
          onChange={(e) => setDia(e.value)}
          options={diasSemana}
          optionLabel="name"
          placeholder="Seleccione un día"
          className="w-full"
        />
      </div>

      <div className="mb-3">
        <label htmlFor="tipo-pago-select" className="mb-1">
          Tipo de pago
        </label>
        <SelectButton
          id="tipo-pago-select"
          options={tiposPago}
          value={metodoPago}
          onChange={(e) => setMetodoPago(e.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="cantidad-input" className="mb-1">
          Cantidad de entradas
        </label>
        <InputNumber
          id="cantidad-input"
          value={cantidadEntrada}
          onValueChange={(e) => setCantidadEntrada(e.value)}
          min={1}
          showButtons
        />
      </div>

      <div className="mb-3">
        <label htmlFor="ciudad-input" className="mb-1">
          Ciudad
        </label>
        <InputText
          id="ciudad-input"
          value={ciudad}
          onChange={(e) => setCiudad(e.target.value)}
        />
      </div>

      <div className="mb-3">
        <label htmlFor="pelicula-list" className="mb-1">
          Película
        </label>
        <ListBox
          id="pelicula-list"
          value={pelicula}
          options={peliculas}
          onChange={(e) => setPelicula(e.value)}
          optionLabel="name"
          className="w-full"
        />
      </div>

      <div className="mb-3">
        <Button label="Comprar" icon="pi pi-check" onClick={handleClick} />
      </div>

      {}
      {mensajeError && (
        <p style={{ color: 'red', fontSize: '0.9rem' }}>{mensajeError}</p>
      )}
    </Panel>
  )
}

export default EntradaForm

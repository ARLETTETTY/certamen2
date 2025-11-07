import React, { useState } from 'react'
import { Panel } from 'primereact/panel'
import { Dropdown } from 'primereact/dropdown'
import { DataTable } from 'primereact/datatable'
import { Column } from 'primereact/column'

function EntradasTable({ entradas = [] }) {
  const [peliculaFiltro, setPeliculaFiltro] = useState(null)

  const peliculasUnicas = []
  for (let i = 0; i < entradas.length; i++) {
    const peli = entradas[i].pelicula
    if (!peliculasUnicas.includes(peli)) {
      peliculasUnicas.push(peli)
    }
  }

  const peliculasOptions = peliculasUnicas.map((p) => ({
    label: p,
    value: p,
  }))

  let entradasFiltradas = entradas
  if (peliculaFiltro) {
    entradasFiltradas = entradas.filter((e) => e.pelicula === peliculaFiltro)
  }

  return (
    <Panel header="Entradas Compradas">
      <div className="mb-3">
        <span>Filtrar por película:</span>
        <Dropdown
          value={peliculaFiltro}
          options={peliculasOptions}
          onChange={(e) => setPeliculaFiltro(e.value)}
          placeholder="Todas"
          showClear
        />
      </div>

      <DataTable value={entradasFiltradas} tableStyle={{ minWidth: '40rem' }}>
        <Column field="dia" header="Día" />
        <Column field="pelicula" header="Película" />
        <Column field="cantidad" header="Cantidad" />
        <Column field="valor" header="Valor a pagar" />
      </DataTable>
    </Panel>
  )
}

export default EntradasTable

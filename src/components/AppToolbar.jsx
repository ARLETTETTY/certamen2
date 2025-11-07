// src/components/AppToolbar.jsx
import React from 'react'

import { Toolbar } from 'primereact/toolbar'

function AppToolbar() {
  const start = <h2 className="m-0">Sansamark</h2>

  return (
    <div className="mb-3">
      <Toolbar start={start} />
    </div>
  )
}

export default AppToolbar



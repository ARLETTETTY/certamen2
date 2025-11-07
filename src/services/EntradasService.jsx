const localKey = 'entradas_data'

const getEntradas = () => {
  const data = localStorage.getItem(localKey)
  if (data != null) {
    return JSON.parse(data)
  }
  return []
}

const createEntrada = (entrada) => {
  const lista = getEntradas()
  const valor = entrada.cantidad * 5000

  const nuevaEntrada = {
    ...entrada,
    valor,
  }

  const nuevaLista = [...lista, nuevaEntrada]
  localStorage.setItem(localKey, JSON.stringify(nuevaLista))
}

const deleteAllEntradas = () => {
  localStorage.removeItem(localKey)
}

export { getEntradas, createEntrada, deleteAllEntradas }

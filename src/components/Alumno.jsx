import { useEffect, useState } from 'react'

function Alumno() {
  const [alumno, setAlumno] = useState(null)
  const [cargando, setCargando] = useState(true)
  const [error, setError] = useState(null)

  useEffect(() => {
    fetch('http://localhost:8000/index.php')
      .then((respuesta) => {
        if (!respuesta.ok) {
          throw new Error('No se pudieron obtener los datos')
        }
        return respuesta.json()
      })
      .then((datos) => {
        setAlumno(datos)
        setCargando(false)
      })
      .catch(() => {
        setError('Error al conectar con la API PHP')
        setCargando(false)
      })
  }, [])

  if (cargando) {
    return <p>Cargando datos del alumno...</p>
  }

  if (error) {
    return <p>{error}</p>
  }

  return (
    <section className="tarjeta">
      <h2>Datos del alumno</h2>

      <p><strong>Matrícula:</strong> {alumno.matricula}</p>
      <p><strong>Nombre:</strong> {alumno.nombre}</p>
      <p><strong>Edad:</strong> {alumno.edad} años</p>
      <p><strong>Correo:</strong> {alumno.correo}</p>
      <p><strong>Semestre:</strong> {alumno.semestre}</p>
    </section>
  )
}

export default Alumno
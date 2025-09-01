import { Estadistica } from "./components/Estadistica"
import { HeaderTareas } from "./components/HeaderTareas"

function App() {
  const tareas = [
    {
      id: 1,
      titulo: "Tarea 1",
      prioridad: "alta",
      categoria: "Soporte xxx",
      completada: true
    }
  ]

  return (
    <>
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-indigo-50 p-6">
        <div className="max-w-4xl mx-auto">
          <HeaderTareas />
            <Estadistica tareas={tareas} />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-8">
          <div className="bg-white rounded-xl p-6">
            <h2 className="text-2xl font-semibold">agregar nueva tarea</h2>
          <div className="space-y-4"></div>

            </div>
            </div>

        </div>
      </div>
    </>
  )
}

export default App
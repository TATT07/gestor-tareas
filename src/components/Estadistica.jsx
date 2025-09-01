export const Estadistica = ({ tareas }) => {
  const total = tareas.length;
  const completadas = tareas.filter((tarea) => tarea.completada).length;
  const progreso = total > 0 ? (completadas / total) * 100 : 0;

  return (
    <div className="bg-gradient-to-r  from-violet-900 to-violet-400  text-white p-6 rounded-xl shadow-lg">
      <h3 className="text-center text-xl font-bold mb-3">Estadistica de progreso</h3>
      <div className="grid grid-cols-3 gap-4">
        <div className="text-center">
          <div className="text-2xl font-bold">{total}</div>
          <div className="text-sm opacity-90">Total</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{completadas}</div>
          <div className="text-sm opacity-90">Completadas</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold">{progreso}</div>
          <div className="text-sm opacity-90">Progreso</div>
        </div>
      </div>
      <div>
        <div className="mt-4 bg-white bg-opacity-30 rounded-full h-3">
          <div
            className="bg-sky-300 h-3 rounded-full transition-all duration-500"
            style={{ width: `${progreso}%` }}
          ></div>
        </div>
      </div>
    </div>
  );
};

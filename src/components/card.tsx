import { useState } from "react"

interface Props {
  nombre: string;
  edad: number;
  children?: React.ReactNode;
}

function Card(parametros: Props){
  const [count, setCount] = useState(0)
  const [count2, setCount2] = useState(0)
    return (
        <>
        <div className="card">
            <h2>Hola {parametros.nombre}, con edad: {parametros.edad}</h2>
            <button onClick={() => setCount((count) => count + 1)}>
                count is {count}
            </button>
            <button onClick={() => setCount2(count2 + 1)}>
                count is {count2}
            </button>
        </div>
        </>
    )
}
export { Card }
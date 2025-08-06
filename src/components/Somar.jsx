import { useState } from "react"

function Somar() {
    const [somar, setSomar] = useState(0)
    const [numero1, setNumero1] = useState(0)
    const [numero2, setNumero2] = useState(0)
    
    return(
        <section>
            <h1>Lição reajuste do 3 bimestre, Somar</h1>
            <input type="number" placeholder="número 1:" onChange={(e) => setNumero1(e.target.valueAsNumber)}/>
            <input type="number" placeholder="número 2:"  onChange={(e) => setNumero2(e.target.valueAsNumber)}/>
            <button onClick={() => setSomar(numero1 + numero2)}>Somar</button>
            <h1>{somar}</h1>
        </section>
    )
}

export default Somar
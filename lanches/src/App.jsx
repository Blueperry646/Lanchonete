import { useState } from 'react'
import './App.css'
import imageCombo1 from './assets/burger.jpg'
import imageCombo2 from './assets/evenburgerer.jpg'
function App() {
  const [tipoCombo,setTipoCombo] = useState(casal);

  const alterarCombo = () => {
    setTipoCombo(tipoCombo === 'casal' ? 'familia' : 'casal')
  }
const dadosCombo = {  
  solidao: {
    imagem: imageCombo1,
    titulo: "Combo para uma pessoa",
    preco: 'R$30,00',
    descricao: 'Um hamburger, e um bonequinho'
  },
  bom: {
    imagem: imageCombo2,
    titulo: "Combo bom",
    preco: 'R$60,00',
    descricao: 'Um hamburger bom'
  }
} 
  return (
    <>


    </>
  )
}

export default App
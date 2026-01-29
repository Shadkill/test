import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import ParamEditor from './ParamEditor.tsx'
const params = [{ id: 1, name: "Длина", type: "string" }, {id:2, name:"Назначение", type:"string"}];
const model = { paramsValues: [{ paramId: 1, value: "Макси" },{paramId:2, value:"Повседневное"}], colors: [] };


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ParamEditor params={params} model={model} />
  </StrictMode>,
)

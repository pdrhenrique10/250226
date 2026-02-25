import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import CadastrodeProdutos from './Components/CadastrodeProdutos';
import FormCadastro from './Components/FormCadastro';
import FormConfiguracoes from './Components/FormConfiguracoes';
import FormPreferencias from './Components/FormPreferencias';
import Quantidade from './Components/Quantidade';
import MonitorEstoque from './Components/MonitorEstoque';
import CronometroSimples from './Components/CronometroSimples';
import ContadorEstoque from './Components/ContadorEstoque';

createRoot(document.getElementById('root')).render(
  <StrictMode>
<div>
  <FormCadastro />
  <FormConfiguracoes />
  <FormPreferencias />
  <Quantidade />
  <CadastrodeProdutos />
  <ContadorEstoque />
  <MonitorEstoque />
  <CronometroSimples />
</div>
  </StrictMode> 
);

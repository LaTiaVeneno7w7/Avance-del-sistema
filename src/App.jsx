import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './App.css';

import MainLayout from './components/MainLayout';

import Login from './pages/Login';
import RecoverPassword from './pages/RecoverPassword';

import Dashboard from './pages/Dashboard'; 

import Repuestos from './pages/Repuestos'; 
import NuevoRepuesto from './pages/NuevoRepuesto'; 
import StockCritico from './pages/StockCritico'; 
import KitsGnv from './pages/KitsGnv';
import InstalacionesMes from './pages/InstalacionesMes';

import Usuarios from './pages/Usuarios';
import NuevoUsuario from './pages/NuevoUsuario';

import Categorias from './pages/Categorias';
import NuevaCategoria from './pages/NuevaCategoria';

import Autos from './pages/Autos';
import NuevoAuto from './pages/NuevoAuto';

import MarcasAutos from './pages/MarcasAutos';
import NuevaMarcaAuto from './pages/NuevaMarcaAuto';

import MarcasRepuestos from './pages/MarcasRepuestos';
import NuevaMarcaRepuesto from './pages/NuevaMarcaRepuesto';

import Clientes from './pages/Clientes';
import NuevoCliente from './pages/NuevoCliente';

import Entradas from './pages/Entradas';
import NuevaEntrada from './pages/NuevaEntrada';
import Salidas from './pages/Salidas';
import NuevaSalida from './pages/NuevaSalida';

import ReporteAlmacen from './pages/ReporteAlmacen';
import ReporteAutos from './pages/ReporteAutos';
import ReporteClientes from './pages/ReporteClientes';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/recuperar" element={<RecoverPassword />} />

        <Route path="/dashboard" element={<MainLayout><Dashboard /></MainLayout>} />
        
        <Route path="/repuestos" element={<MainLayout><Repuestos /></MainLayout>} />
        <Route path="/nuevo-repuesto" element={<MainLayout><NuevoRepuesto /></MainLayout>} />
        <Route path="/stock-critico" element={<MainLayout><StockCritico /></MainLayout>} />
        <Route path="/kits-gnv" element={<MainLayout><KitsGnv /></MainLayout>} />
        <Route path="/instalaciones-mes" element={<MainLayout><InstalacionesMes /></MainLayout>} />
        
        <Route path="/usuarios" element={<MainLayout><Usuarios /></MainLayout>} />
        <Route path="/nuevo-usuario" element={<MainLayout><NuevoUsuario /></MainLayout>} />
        
        <Route path="/categorias" element={<MainLayout><Categorias /></MainLayout>} />
        <Route path="/nueva-categoria" element={<MainLayout><NuevaCategoria /></MainLayout>} />

        <Route path="/autos" element={<MainLayout><Autos /></MainLayout>} />
        <Route path="/nuevo-auto" element={<MainLayout><NuevoAuto /></MainLayout>} />

        <Route path="/marcas-autos" element={<MainLayout><MarcasAutos /></MainLayout>} />
        <Route path="/nueva-marca-auto" element={<MainLayout><NuevaMarcaAuto /></MainLayout>} />

        <Route path="/marcas-repuestos" element={<MainLayout><MarcasRepuestos /></MainLayout>} />
        <Route path="/nueva-marca-repuesto" element={<MainLayout><NuevaMarcaRepuesto /></MainLayout>} />

        <Route path="/clientes" element={<MainLayout><Clientes /></MainLayout>} />
        <Route path="/nuevo-cliente" element={<MainLayout><NuevoCliente /></MainLayout>} />

        <Route path="/entradas" element={<MainLayout><Entradas /></MainLayout>} />
        <Route path="/nueva-entrada" element={<MainLayout><NuevaEntrada /></MainLayout>} />
        <Route path="/salidas" element={<MainLayout><Salidas /></MainLayout>} />
        <Route path="/nueva-salida" element={<MainLayout><NuevaSalida /></MainLayout>} />

        <Route path="/reporte-almacen" element={<MainLayout><ReporteAlmacen /></MainLayout>} />
        <Route path="/reporte-autos" element={<MainLayout><ReporteAutos /></MainLayout>} />
        <Route path="/reporte-clientes" element={<MainLayout><ReporteClientes /></MainLayout>} />

        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
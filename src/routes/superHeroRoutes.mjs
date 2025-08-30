import express from 'express';
import {
    obtenerSuperheroePorIdController,
    obtenerTodosLosSuperheroesController,
    buscarSuperheroesPorAtributoController,
    obtenerSuperheroesMayoresDe30Controller,
    crearSuperheroeController,
    actualizarSuperheroePorIdController, 
    eliminarSuperheroePorIdController, 
    eliminarSuperheroePorNombreController
} from '../controllers/superheroesController.mjs';

const router = express.Router();

router.get('/heroes', obtenerTodosLosSuperheroesController);
router.get('/heroes/mayores-30', obtenerSuperheroesMayoresDe30Controller); 
router.get('/heroes/buscar/:atributo/:valor', buscarSuperheroesPorAtributoController);
router.get('/heroes/:id', obtenerSuperheroePorIdController); 

// Crear nuevo superhéroe
router.post('/heroes', crearSuperheroeController);

// Actualizar superhéroe por ID
router.put('/heroes/:id', actualizarSuperheroePorIdController);

// Eliminar superhéroe por nombre
router.delete('/heroes/nombre/:nombre', eliminarSuperheroePorNombreController);

// Eliminar superhéroe por ID
router.delete('/heroes/id/:id', eliminarSuperheroePorIdController);

export default router;
console.log("Rutas de superhéroes cargadas");

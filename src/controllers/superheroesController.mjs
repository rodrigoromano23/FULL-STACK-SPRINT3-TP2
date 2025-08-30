import {
    obtenerSuperheroePorId,
    obtenerTodosLosSuperheroes,
    buscarSuperheroesPorAtributo,
    obtenerSuperheroesMayoresDe30,
    crearSuperheroe,
    actualizarSuperheroePorNombre,
    actualizarSuperheroePorId,
    eliminarSuperheroePorNombre,
    eliminarSuperheroePorId
} from '../services/superheroesService.mjs';
import { renderizarSuperheroe, renderizarListaSuperheroe } from '../views/responseView.mjs';
import { Types } from 'mongoose';

// --- Funciones GET ---
export async function obtenerSuperheroePorIdController(req, res) {
    try {
        const { id } = req.params;
        const superheroe = await obtenerSuperheroePorId(id);
        if (!superheroe) {
            return res.status(404).send({ mensaje: 'Superheroe no encontrado' });
        }
        const superheroeFormateado = renderizarSuperheroe(superheroe);
        res.status(200).json(superheroeFormateado);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al obtener Superheroe', error: error.mensaje });
    }
}

export async function obtenerTodosLosSuperheroesController(req, res) {
    try {
        const superheroes = await obtenerTodosLosSuperheroes();
        const superheroeFormateado = renderizarListaSuperheroe(superheroes);
        res.status(200).json(superheroeFormateado);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al buscar los superheroes', error: error.mensaje });
    }
}

export async function buscarSuperheroesPorAtributoController(req, res) {
    try {
        const { atributo, valor } = req.params;
        const superheroes = await buscarSuperheroesPorAtributo(atributo, valor);
        if (superheroes.length === 0) {
            return res.status(404).send(
                { mensaje: 'No se encontraron superheroes con ese atributo' });
        }
        const superheroesFormateado = renderizarListaSuperheroe(superheroes);
        res.status(200).json(superheroesFormateado);
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al buscar los superheroes', error: error.mensaje });
    }
}

export async function obtenerSuperheroesMayoresDe30Controller(req, res) {
    try {
        const superheroes = await obtenerSuperheroesMayoresDe30();
        if (superheroes.length === 0) {
            return res.status(404).send(
                { mensaje: 'No se encontraron superheroes mayores de 30 años' });
        }
        const superheroeFormateado = renderizarListaSuperheroe(superheroes);
        res.status(200).json(superheroeFormateado);
    } catch (error) {
        res.status(500).send(
            { mensaje: 'Error al obtener superheroes mayores de 30', error: error.message });
    }
}

// --- Funciones para crear, actualizar y eliminar ---
export async function crearSuperheroeController(req, res) {
    try {
        const nuevoSuperheroe = req.body;
        const creado = await crearSuperheroe(nuevoSuperheroe);
        res.status(201).json({ mensaje: 'Superhéroe creado correctamente', data: creado });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al crear superhéroe', error: error.message });
    }
}

export async function actualizarSuperheroePorNombreController(req, res) {
    try {
        const { nombre } = req.params;
        const datosActualizados = req.body;
        const actualizado = await actualizarSuperheroePorNombre(nombre, datosActualizados);
        if (!actualizado) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        }
        res.status(200).json({ mensaje: 'Superhéroe actualizado correctamente', data: actualizado });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al actualizar superhéroe', error: error.message });
    }
}

export async function actualizarSuperheroePorIdController(req, res) {
    try {
        const { id } = req.params;
        const datosActualizados = req.body;
        if (!Types.ObjectId.isValid(id)) {
            return res.status(400).send({ mensaje: 'ID de superhéroe no válido.' });
        }
        const actualizado = await actualizarSuperheroePorId(id, datosActualizados);
        if (!actualizado) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        }
        res.status(200).json({ mensaje: 'Superhéroe actualizado correctamente', data: actualizado });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al actualizar superhéroe', error: error.message });
    }
}

export async function eliminarSuperheroePorNombreController(req, res) {
    try {
        const { nombre } = req.params;
        const eliminado = await eliminarSuperheroePorNombre(nombre);
        if (!eliminado) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        }
        res.status(200).json({ mensaje: 'Superhéroe eliminado correctamente', data: eliminado });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al eliminar superhéroe', error: error.message });
    }
}

export async function eliminarSuperheroePorIdController(req, res) {
    try {
        const { id } = req.params;
        if (!Types.ObjectId.isValid(id)) {
            return res.status(400).send({ mensaje: 'ID de superhéroe no válido.' });
        }
        const eliminado = await eliminarSuperheroePorId(id);
        if (!eliminado) {
            return res.status(404).send({ mensaje: 'Superhéroe no encontrado' });
        }
        res.status(200).json({ mensaje: 'Superhéroe eliminado correctamente', data: eliminado });
    } catch (error) {
        res.status(500).send({ mensaje: 'Error al eliminar superhéroe', error: error.message });
    }
}
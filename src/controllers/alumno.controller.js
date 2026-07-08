import * as AlumnoService from '../services/alumno.service.js';

export const getAll = async (req, res) => {
  const alumnos = await AlumnoService.getAll({ grado: req.query.grado });
  res.json(alumnos);
};

export const getById = async (req, res) => {
  const alumno = await AlumnoService.getById(Number(req.params.id));
  res.json(alumno);
};

export const create = async (req, res) => {
  const nuevoAlumno = await AlumnoService.create(req.body);
  res.status(201).json(nuevoAlumno);
};

export const update = async (req, res) => {
  const alumnoActualizado = await AlumnoService.update(
    Number(req.params.id),
    req.body,
  );
  res.json(alumnoActualizado);
};

export const remove = async (req, res) => {
  await AlumnoService.remove(Number(req.params.id));
  res.status(204).send();
};
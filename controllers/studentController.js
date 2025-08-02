import fs from "fs";
const dataPath = "./data/students.json";

const readData = () => JSON.parse(fs.readFileSync(dataPath));
const writeData = (data) =>
  fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));

export const getAllStudents = (ree, res) => {
  const students = readData();
  res.json(students);
};

export const getStudent = (req, res) => {
  const students = readData();
  const student = students.find((s) => s.id === req.params.id);
  if (!student) return res.status(404).json({ message: "student not found" });
  res.json(student);
};

export const addStudent = (req, res) => {
  const students = readData();
  const newStudent = {
    ...req.body,
    grades: [],
    averageGrade: 0,
  };
  students.push(newStudent);
  writeData(students);
  res.status(201).json(newStudent);
};

export const updateStudent = (req, res) => {
  const students = readData();
  const index = students.findIndex((s) => s.id === req.params.id);
  if (index === -1)
    return res.status(404).json({ message: "student not found" });

  students[index] = { ...students[index], ...req.body };
  writeData(students);
  res.json(students[index]);
};

export const deleteStudent = (req, res) => {
  const students = readData();
  const filtered = students.filter((s) => s.id === req.params.id);

  if (filtered === -1)
    return res.status(404).json({ message: "user not found" });

  writeData(students);
  res.status(201).json({ message: "user succesfully deleted " });
};

const Employee = require("../models/Employee");

exports.createEmployee = async (req, res) => {

  try {

    const employee = new Employee(req.body);

    const savedEmployee = await employee.save();

    res.status(201).json(savedEmployee);

  } catch (error) {

    res.status(400).json({ message: error.message });

  }

};

exports.getEmployees = async (req, res) => {

  try {

    const employees = await Employee.find();

    res.status(200).json(employees);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};

//Accessing the data
exports.getEmployeeById = async (req, res) => {

  try {

    const employee = await Employee.findById(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(employee);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};

//PUT - update
exports.updateEmployee = async (req, res) => {

  try {

    const employee = await Employee.findByIdAndUpdate(
      req.params.id,
      req.body,
      { new: true, runValidators: true }
    );

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json(employee);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};

//DELETE
exports.deleteEmployee = async (req, res) => {
  try {

    const employee = await Employee.findByIdAndDelete(req.params.id);

    if (!employee) {
      return res.status(404).json({ message: "Employee not found" });
    }

    res.status(200).json({ message: "Employee deleted successfully" });

  } catch (error) {

    res.status(500).json({ message: error.message });

  }
};

// GET - search
exports.searchEmployees = async (req, res) => {

  try {

    const keyword = req.query.name;

    const employees = await Employee.find({
      $or: [
        { fullName: { $regex: keyword, $options: "i" } },
        { department: { $regex: keyword, $options: "i" } }
      ]
    });

    res.status(200).json(employees);

  } catch (error) {

    res.status(500).json({ message: error.message });

  }

};
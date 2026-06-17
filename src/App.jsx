
import { useEffect, useState } from "react";

export default function App() {
  const [employees, setEmployees] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [editId, setEditId] = useState(null);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then(res => res.json())
      .then(data => {
        const indianData = [
          { id: 101, name: "Rohit Sharma", email: "rohit.sharma@gmail.com" },
          { id: 102, name: "Priya Reddy", email: "priya.reddy@gmail.com" },
          { id: 103, name: "Rahul Verma", email: "rahul.verma@gmail.com" },
          { id: 104, name: "Sneha Patel", email: "sneha.patel@gmail.com" }
        ];
        setEmployees([...indianData, ...data]);
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (editId) {
      const updatedEmployee = { id: editId, name, email };

      await fetch(`https://jsonplaceholder.typicode.com/users/${editId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updatedEmployee),
      });

      setEmployees(
        employees.map(emp => emp.id === editId ? updatedEmployee : emp)
      );
      setEditId(null);
    } else {
      const response = await fetch(
        "https://jsonplaceholder.typicode.com/users",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, email }),
        }
      );

      const newEmployee = await response.json();

      setEmployees([
        { ...newEmployee, id: Date.now() },
        ...employees
      ]);
    }

    setName("");
    setEmail("");
  };

  const editEmployee = (employee) => {
    setEditId(employee.id);
    setName(employee.name);
    setEmail(employee.email);
  };

  const deleteEmployee = async (id) => {
    await fetch(`https://jsonplaceholder.typicode.com/users/${id}`, {
      method: "DELETE",
    });

    setEmployees(employees.filter(emp => emp.id !== id));
  };

  return (
    <div className="container">
      <h1>Employee Management System</h1>

      <form onSubmit={handleSubmit} className="form">
        <input
          type="text"
          placeholder="Employee Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />

        <input
          type="email"
          placeholder="Employee Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <button type="submit">
          {editId ? "Update Employee" : "Add Employee"}
        </button>
      </form>

      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Actions</th>
          </tr>
        </thead>

        <tbody>
          {employees.map(employee => (
            <tr key={employee.id}>
              <td>{employee.name}</td>
              <td>{employee.email}</td>
              <td>
                <button className="edit" onClick={() => editEmployee(employee)}>
                  Edit
                </button>
                <button className="delete" onClick={() => deleteEmployee(employee.id)}>
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

import { useState, useEffect } from "react";
import axios from "axios";

function API() {
  const API_URL = "https://jsonplaceholder.typicode.com/users";

  const [users, setUsers] = useState([]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  // Read Users
  useEffect(() => {
    getUsers();
  }, []);

  async function getUsers() {
    try {
      const response = await axios.get(API_URL);
      setUsers(response.data);
    } catch (error) {
      console.log(error);
    }
  }

  // Add User
  async function addUser() {
    if (name === "" || email === "") {
      alert("Please fill all details.");
      return;
    }

    try {
      const response = await axios.post(API_URL, {
        name,
        email,
      });

      setUsers([...users, response.data]);
      setName("");
      setEmail("");

      alert("User Added Successfully!");
    } catch (error) {
      console.log(error);
    }
  }

  // Update User
  async function updateUser(id) {
    try {
      const response = await axios.put(`${API_URL}/${id}`, {
        name: "Jashu",
        email: "jashu@gmail.com",
      });

      setUsers(
        users.map((user) =>
          user.id === id ? response.data : user
        )
      );

      alert("User Updated Successfully!");
    } catch (error) {
      console.log(error);
    }
  }

  // Delete User
  async function deleteUser(id) {
    try {
      await axios.delete(`${API_URL}/${id}`);

      setUsers(users.filter((user) => user.id !== id));

      alert("User Deleted Successfully!");
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <div style={{ margin: "20px" }}>
      <h1>React CRUD Operations</h1>

      <label>
        <b>Name:</b>
      </label>
      <br />
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Enter Name"
      />

      <br />
      <br />

      <label>
        <b>Email:</b>
      </label>
      <br />
      <input
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        placeholder="Enter Email"
      />

      <br />
      <br />

      <button onClick={addUser}>Add User</button>

      <hr />

      <h2>User List</h2>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Email</th>
            <th>Update</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {users.map((user) => (
            <tr key={user.id}>
              <td>{user.id}</td>
              <td>{user.name}</td>
              <td>{user.email}</td>

              <td>
                <button onClick={() => updateUser(user.id)}>
                  Update
                </button>
              </td>

              <td>
                <button onClick={() => deleteUser(user.id)}>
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

export default API;
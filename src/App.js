import "./styles.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useEffect, useState } from "react";

function App() {
  const [users, setUsers] = useState([]);
  const [isLoading, setIsloading] = useState(true);

  useEffect(() => {
    getEmployees();
  }, []);

  const getEmployees = async () => {
    try {
      const res = await fetch("https://jsonplaceholder.typicode.com/users");
      const data = await res.json();
      setUsers(data);
    } catch (error) {
      console.error(" error occured");
    } finally {
      setIsloading(false);
    }
  };

  const EmpDetail = () => {
    return (
      <>
        {isLoading ? (
          <h1>Loading...</h1>
        ) : (
          <div style={{ padding: "20px" }}>
            <table border="1" cellPadding="10">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Name</th>
                  <th>Email</th>
                  <th>website</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.id}>
                    <td>{user.id}</td>
                    <td>{user.name}</td>
                    <td>{user.email}</td>
                    <td>{user.website}</td>
                    <td></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </>
    );
  };

  return (
    <>
      <div style={{ padding: "20px" }}>
        <h1>React CRUD Application</h1>
        {EmpDetail()}
      </div>
    </>
  );
}

export default App;

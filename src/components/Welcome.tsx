import { invoke } from "@tauri-apps/api/core";
import Database from "@tauri-apps/plugin-sql";
import { useEffect, useState } from "react";
import Navbar from "./layout/Navbar";

export default function Welcome() {
  const [firstName, setFirstName] = useState<string>("");
  const [lastName, setLastName] = useState<string>("");
  const [phoneNumber, setPhoneNumber] = useState<string>("");
  const [users, setUsers] = useState<
    { id: number; name: string; lastname: string; phone: string }[]
  >([]);

  async function connectToDatabase() {
    const db = await Database.load("mysql://root:@127.0.0.1/tauri-test");
    if (db) {
      alert("Conexión a la base de datos establecida");
    } else {
      alert("Error al conectar a la base de datos");
    }
  }

  async function loadUsers() {
    const db = await Database.load("mysql://root:@127.0.0.1/tauri-test");
    if (db) {
      const users: {
        id: number;
        name: string;
        lastname: string;
        phone: string;
      }[] = await db.select("SELECT * FROM users");
      setUsers(users);
      console.log(users);
    }
  }

  async function greet() {
    // Learn more about Tauri commands at https://tauri.app/develop/calling-rust/
    const response = await invoke("greet");
    // alert(response);
    alert(response);
  }

  async function registerUser(e: React.MouseEvent<HTMLButtonElement>) {
    e.preventDefault();
    const db = await Database.load("mysql://root:@127.0.0.1/tauri-test");
    if (db && firstName !== "" && lastName !== "" && phoneNumber !== "") {
      await db.execute(
        "INSERT INTO users (name, lastname, phone) VALUES (?, ?, ?)",
        [firstName, lastName, phoneNumber],
      );
      alert("Usuario registrado exitosamente");
    } else {
      alert("Error al conectar a la base de datos o con los datos añadidos.");
    }
  }

  useEffect(() => {
    loadUsers();
  }, []);

  return (
    <>
      <Navbar />
      <div className="flex flex-col items-center justify-center h-screen">
        <h1 className="text-4xl font-bold mb-4">¡Bienvenido a Tauri!</h1>
        <button
          onClick={greet}
          className="mt-4 px-4 py-2 bg-blue-500 text-white rounded hover:cursor-pointer"
        >
          Comunicate con el backend
        </button>
        <button
          onClick={connectToDatabase}
          className="mt-4 px-4 py-2 bg-green-500 text-white rounded hover:cursor-pointer"
        >
          Conectar a la base de datos
        </button>

        <div className="mt-8">
          <form>
            <fieldset className="fieldset bg-base-200 border-base-300 rounded-box w-xs border p-4">
              <legend className="fieldset-legend">Registro</legend>

              <label className="label">First Name</label>
              <input
                type="text"
                className="input"
                placeholder="First Name"
                value={firstName}
                onChange={(e) => setFirstName(e.target.value)}
              />

              <label className="label">Last Name</label>
              <input
                type="text"
                className="input"
                placeholder="Last Name"
                value={lastName}
                onChange={(e) => setLastName(e.target.value)}
              />

              <label className="label">Phone Number</label>
              <input
                type="text"
                className="input"
                placeholder="Phone Number"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
              />

              <button className="btn btn-neutral mt-4" onClick={registerUser}>
                Register
              </button>
            </fieldset>
          </form>
        </div>

        <div>
          {users.length > 0 ? (
            <ul>
              {users.map((user) => (
                <li key={user.id}>
                  {user.name} {user.lastname} - {user.phone}
                </li>
              ))}
            </ul>
          ) : (
            <div className="flex mt-4 w-52 flex-col gap-2">
              <div className="skeleton h-4 w-full"></div>
              <div className="skeleton h-4 w-full"></div>
              <div className="skeleton h-4 w-full"></div>
              <div className="skeleton h-4 w-full"></div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

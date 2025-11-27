import React, { useState } from "react";
import Table from "./component/Table";

const App = () => {
  const [info, setInfo] = useState([]);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "",
    hobbies: [],
  });

  const [searchText, setSearchText] = useState("");


  function handleChange(e) {
    const { name, value, type, checked } = e.target;
    if (name === "hobbies") {
      if (checked) {
        setForm({ ...form, hobbies: [...form.hobbies, value] });
      } else {
        setForm({
          ...form,
          hobbies: form.hobbies.filter((h) => h !== value),
        });
      }
    } else {
    
      setForm({ ...form, [name]: value });
    }
  }  
  function onSubmit(e) {
    e.preventDefault();

    if (editId !== null) {

      setInfo((prev) =>
        prev.map((item) =>
          item.id === editId ? { ...form, id: editId } : item
        )
      );
      setEditId(null);
    } else {
      setInfo([...info, { ...form, id: Date.now() }]);
    }
    setForm({
      name: "",
      email: "",
      phone: "",
      gender: "",
      hobbies: [],
    });
  }

  function handleDelete(id) {
    setInfo(info.filter((item) => item.id !== id));
  }


  function handleEdit(id) {
    const item = info.find((i) => i.id === id);
    setEditId(id);
    setForm({ ...item }); 
  }

 
  const filteredInfo = info.filter((item) =>
    item.name.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <>
      
      <form onSubmit={onSubmit} className="flex flex-col gap-4 p-5">
        <label>Name</label>
        <input
          name="name"
          type="text"
          className="border"
          value={form.name}
          onChange={handleChange}
          required
        />

        <label>Email</label>
        <input
          name="email"
          type="email"
          className="border"
          value={form.email}
          onChange={handleChange}
          required
        />

        <label>Phone</label>
        <input
          name="phone"
          type="number"
          className="border"
          value={form.phone}
          onChange={handleChange}
          required
        />

    
        <div required >
          <p>Gender</p>
          <label>
            <input
              type="radio"
              name="gender"
              value="Male"
              
              checked={form.gender === "Male"}
              onChange={handleChange}
            />{" "}
            Male
          </label>

          <label className="ml-4">
            <input
              type="radio"
              name="gender"
              value="Female"
              checked={form.gender === "Female"}
              onChange={handleChange}
            />{" "}
            Female
          </label>
        </div>

  
        <div>
          <p>Hobbies</p>
          <label>
            <input
              type="checkbox"
              name="hobbies"
              value="Cricket"
              checked={form.hobbies.includes("Cricket")}
              onChange={handleChange}
            />{" "}
            Cricket
          </label>

          <label className="ml-4">
            <input
              type="checkbox"
              name="hobbies"
              value="Music"
              checked={form.hobbies.includes("Music")}
              onChange={handleChange}
            />{" "}
            Music
          </label>

          <label className="ml-4">
            <input
              type="checkbox"
              name="hobbies"
              value="Reading"
              checked={form.hobbies.includes("Reading")}
              onChange={handleChange}
            />{" "}
            Reading
          </label>
        </div>

        <button className="border p-2 bg-amber-300 w-60">
          {editId ? "Update" : "Save"}
        </button>
      </form>

      <input
        type="text"
        className="border flex justify-center m-auto rounded p-2"
        placeholder="search..."
        onChange={(e) => setSearchText(e.target.value)}
      />

      <Table info={filteredInfo} onDelete={handleDelete} onEdit={handleEdit} />
    </>
  );
};

export default App;

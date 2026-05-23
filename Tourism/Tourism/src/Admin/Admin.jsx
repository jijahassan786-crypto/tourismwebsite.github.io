import { useState, useEffect } from "react"
import { supabase } from "../supabaseClinte"
export default function Admin() {
  const [title, setTitle] = useState("")
  const [country, setCountry] = useState("")
  const [image, setImage] = useState("")
  const [data, setData] = useState([])

  // 🔥 FETCH DATA (.from)
  useEffect(() => {
    fetchData()
  }, [])

  async function fetchData() {
    const { data, error } = await supabase
      .from("tourism")
      .select("*")

    if (error) {
      console.log(error.message)
    } else {
      setData(data || [])
    }
  }

  // ➕ ADD DATA (.from)
  async function addPlace() {
    const { error } = await supabase
      .from("tourism")
      console.log(title, country, image)
      .insert([
        {
          title: title,
          country: country,
          image: image
        }
   
      ])

    if (error) {
      console.log(error.message)
    } else {
      setTitle("")
      setCountry("")
      setImage("")
      fetchData()
    }
  }

  // ❌ DELETE DATA (.from)
  async function deletePlace(id) {
    const { error } = await supabase
      .from("tourism")
      .delete()
      .eq("id", id)

    if (error) {
      console.log(error.message)
    } else {
      fetchData()
    }
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1>Admin Panel</h1>

      {/* FORM */}
      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <input
        placeholder="Country"
        value={country}
        onChange={(e) => setCountry(e.target.value)}
      />

      <input
        placeholder="Image URL"
        value={image}
        onChange={(e) => setImage(e.target.value)}
      />

      <button onClick={addPlace}>
        Add Destination
      </button>

      <hr />

      {/* LIST */}
      {data.map((item) => (
        <div key={item.id} style={{ marginBottom: "10px" }}>
          <h3>{item.title}</h3>
          <p>{item.country}</p>

          <img
            src={item.image}
            alt=""
            width="120"
            height="80"
          />

          <br />

          <button onClick={() => deletePlace(item.id)}>
            Delete
          </button>
        </div>
      ))}
    </div>
  )
}
import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [recipes, setRecipes] = useState([]);
  const [newRecipe, setNewRecipe] = useState("");
  const [searchTerm, setSearchTerm] = useState("");

  // Fetch initial data (simulating recipe list)
  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setRecipes(data);
      });
  }, []);

  // ✅ Add a new recipe
  const handleAddRecipe = () => {
    if (newRecipe.trim() === "") {
      alert("Please enter a recipe name!");
      return;
    }

    const newItem = {
      id: recipes.length + 1,
      name: newRecipe,
      username: "customUser",
      email: "recipe@custom.com",
    };

    // Add new recipe to the list
    setRecipes([...recipes, newItem]);
    setNewRecipe(""); // clear input
  };

  // ✅ Delete a recipe
  const handleDelete = (id) => {
    const updatedList = recipes.filter((r) => r.id !== id);
    setRecipes(updatedList);
  };

  // ✅ Filter recipes based on search term
  const filteredRecipes = recipes.filter((rec) =>
    rec.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🍳 Recipe Finder</h1>

      {/* Add new recipe input */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Enter new recipe name"
          value={newRecipe}
          onChange={(e) => setNewRecipe(e.target.value)}
          style={{ padding: "8px", marginRight: "10px" }}
        />
        <button onClick={handleAddRecipe}>Add Recipe</button>
      </div>

      {/* Search bar */}
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Search recipes..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          style={{ padding: "8px", width: "200px" }}
        />
      </div>

      {/* Recipe List */}
      <ul style={{ padding: 0 }}>
        {filteredRecipes.length === 0 ? (
          <p>No recipes found!</p>
        ) : (
          filteredRecipes.map((rec) => (
            <li
              key={rec.id}
              style={{
                listStyle: "none",
                border: "1px solid #ccc",
                padding: "10px",
                borderRadius: "8px",
                marginBottom: "10px",
              }}
            >
              <p><strong>Name:</strong> {rec.name}</p>
              <p><strong>Username:</strong> {rec.username}</p>
              <p><strong>Email:</strong> {rec.email}</p>
              <button
                onClick={() => handleDelete(rec.id)}
                style={{
                  background: "red",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  padding: "5px 10px",
                  cursor: "pointer",
                }}
              >
                Delete
              </button>
            </li>
          ))
        )}
      </ul>
    </div>
  );
}

export default App;

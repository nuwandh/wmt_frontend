import { useState, useEffect } from "react";
import axios from "axios";
import ItemList from "./components/ItemList";
import ItemForm from "./components/ItemForm";
import "./App.css";

// Base URL for the backend API
const API_URL = "https://wmt-lab-test-nmql.onrender.com/api/items";

function App() {
  // State to hold the list of items
  const [items, setItems] = useState([]);

  // State to track the item being edited (null = adding new item)
  const [editingItem, setEditingItem] = useState(null);

  // Fetch all items from the backend when the component mounts
  useEffect(() => {
    fetchItems();
  }, []);

  // Function to fetch all items
  const fetchItems = async () => {
    try {
      const response = await axios.get(API_URL);
      setItems(response.data);
    } catch (error) {
      console.error("Error fetching items:", error);
    }
  };

  // Function to add a new item
  const addItem = async (item) => {
    try {
      await axios.post(API_URL, item);
      fetchItems(); // Refresh the list after adding
    } catch (error) {
      console.error("Error adding item:", error);
    }
  };

  // Function to update an existing item
  const updateItem = async (id, updatedItem) => {
    try {
      await axios.put(`${API_URL}/${id}`, updatedItem);
      setEditingItem(null); // Clear editing state
      fetchItems(); // Refresh the list after updating
    } catch (error) {
      console.error("Error updating item:", error);
    }
  };

  // Function to delete an item
  const deleteItem = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      fetchItems(); // Refresh the list after deleting
    } catch (error) {
      console.error("Error deleting item:", error);
    }
  };

  return (
    <div className="app">
      <h1>📦 Item Manager</h1>

      {/* Form to add or edit an item */}
      <ItemForm
        onAdd={addItem}
        onUpdate={updateItem}
        editingItem={editingItem}
        setEditingItem={setEditingItem}
      />

      {/* List of all items */}
      <ItemList
        items={items}
        onDelete={deleteItem}
        onEdit={setEditingItem}
      />
    </div>
  );
}

export default App;

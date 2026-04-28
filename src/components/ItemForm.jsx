import { useState, useEffect } from "react";

/**
 * ItemForm Component
 * A simple form to add a new item or edit an existing one.
 * Switches between "Add" and "Update" mode based on the editingItem prop.
 */
function ItemForm({ onAdd, onUpdate, editingItem, setEditingItem }) {
  // Local form state
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  const [price, setPrice] = useState("");

  // When editingItem changes, populate the form fields
  useEffect(() => {
    if (editingItem) {
      setName(editingItem.name);
      setDescription(editingItem.description || "");
      setPrice(editingItem.price || "");
    } else {
      setName("");
      setDescription("");
      setPrice("");
    }
  }, [editingItem]);

  // Handle form submission
  const handleSubmit = (e) => {
    e.preventDefault();

    // Validate: name is required
    if (!name.trim()) {
      alert("Item name is required!");
      return;
    }

    if (editingItem) {
      // Update existing item
      onUpdate(editingItem._id, { name, description, price });
    } else {
      // Add new item
      onAdd({ name, description, price });
    }

    // Reset form fields
    setName("");
    setDescription("");
    setPrice("");
  };

  // Cancel editing and reset form
  const handleCancel = () => {
    setEditingItem(null);
    setName("");
    setDescription("");
    setPrice("");
  };

  return (
    <form className="item-form" onSubmit={handleSubmit}>
      <h2>{editingItem ? "Edit Item" : "Add New Item"}</h2>

      <input
        type="text"
        placeholder="Item Name *"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />

      <input
        type="text"
        placeholder="Item Description"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <input
        type="number"
        placeholder="Item Price"
        value={price}
        onChange={(e) => setPrice(e.target.value)}
        required
      />

      <div className="form-buttons">
        <button type="submit" className="btn-submit">
          {editingItem ? "Update Item" : "Add Item"}
        </button>
        {editingItem && (
          <button type="button" className="btn-cancel" onClick={handleCancel}>
            Cancel
          </button>
        )}
      </div>
    </form>
  );
}

export default ItemForm;

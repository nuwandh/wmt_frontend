/**
 * ItemList Component
 * Displays all items in a list with Edit and Delete buttons for each item.
 */
function ItemList({ items, onDelete, onEdit }) {
  // Show a message if no items exist
  if (items.length === 0) {
    return <p className="no-items">No items found. Add one above!</p>;
  }

  return (
    <div className="item-list">
      <h2>All Items</h2>
      {items.map((item) => (
        <div key={item._id} className="item-card">
          <div className="item-info">
            <h3>{item.name}</h3>
            { }
            <p className="price"><strong>Price:</strong>${item.price}</p>
            <p>{item.description || "No description provided."}</p>
          </div>
          <div className="item-actions">
            <button className="btn-edit" onClick={() => onEdit(item)}>
              ✏️ Edit
            </button>
            <button className="btn-delete" onClick={() => onDelete(item._id)}>
              🗑️ Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

export default ItemList;

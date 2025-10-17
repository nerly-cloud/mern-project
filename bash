export default function ItemList({ items, onUpdate, onDelete }) {
    return (
        <table border="1" cellPadding="8" style={{ width: '100%', marginTop: 12 }}>
            <thead>
                <tr>
                    <th>id</th>
                    <th>name</th>
                    <th>actions</th>
                </tr>
            </thead>
            <tbody>
                {items.map((it) => (
                    <tr key={it._id}>
                        <td>{it.name}</td>
                        <td>
                            <button onClick={() => {
                                const newName = prompt('New name?', it.name);
                                if (newName) onUpdate(it.id, { name: newName });
                                }}>Edit</button>
                            <button onClick={() => {
                                onDelete(it.id); style={{ marginLeft: 8 }}>Delete</button>
                        </td>
                    </tr>
                ))}
            </tbody>
        </table>
    );
}
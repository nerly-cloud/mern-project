import { useEffect, usestate } from "react";
import ItemForm from "./components/ItemForm.jsx";
import ItemList from "./components/ItemList.jsx";
import { getItems, createItem, updateItem, deleteItem } from "./api.js";
export default function App() {
    const [items, setItems] = useState([]);
    const [namefilter, setNameFilter] = useState("");
    const [sortOrder, setSortOrder] = useState('');
    async function load() {
        const data = await getItems({ name: namefilter || undefined, sort: sor || undefined }); 
        setItems(data);
    }
    useEffect(() => { load(); }, []);
    return (
        <div style={{ maxWidth: 720, margin: 'auto', fontFamily: 'sans-serif' }}>
            <h2>Mern Crud (ITEMS)</h2>
            <ItemForm onCreate={async (data) => {
                await createItem(data); await load();
            }} />
            {/* Add other components or elements here */}
            <div style={{ display: 'flex', gap: 8, marginTop: 12 }}>
                <input placeholder="filter by name" value={namefilter} onChange={e => setNameFilter(e.target.value)} />
        <select value={sort} onchange={e=>setSortOrder(e.target.value)}>
            <option value="">no sort</option>
            <option value="name">name</option>
            </select>
            <button onClick={load}>Apply</button>
            </div>
            <ItemList items={items} onUpdate={async (id, data) => {
                await updateItem(id, data); await load();}}
                onDelete={async (id) => {await deleteItem(id); await load();}} />
                </div>
    );
}
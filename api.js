const API_BASE=
"http://localhost:4000/api/items";
export async function getItems(params={}) {
    const qs = new URLSearchParams(params).toString();
    const res = await fetch(`${API_BASE}?${qs}`);
    return res.json();
}
export async function createItem(data) {
    const res = await fetch(API_BASE, {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data),
    });
    return res.json();
}
export async function updateItem(id, data) {
    const res = await fetch(`${API_BASE}/${id}`, {
        method: 'PUT',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify(data),
    });
    return res.json();
}
export async function deleteItem(id) {
    const res = await fetch(`${API_BASE}/${id}`, {
        method: 'DELETE'});
    return res.json();
}
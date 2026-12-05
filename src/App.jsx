
import { useState, useEffect } from "react";
import { debounce } from "./utils";
import "./App.css";

function App() {

    const [searchTerm, setSearchTerm] = useState("");
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    useEffect(() => {

        const query = searchTerm.trim();

        if (query === "") {
            setUsers([]);
            setLoading(false);
            setError("");
            return;
        }

        setLoading(true);
        setError("");

        const controller = new AbortController();

        const fetchUsers = async (searchQuery) => {

            try {

                const response = await fetch(
                    `https://dummyjson.com/users/search?q=${encodeURIComponent(searchQuery)}`,
                    {
                        signal: controller.signal
                    }
                );

                if (!response.ok) {
                    throw new Error("Something went wrong!");
                }

                const data = await response.json();

                if (!controller.signal.aborted) {
                    setUsers(data.users);
                }

            } catch (err) {

                if (err.name !== "AbortError") {
                    setError(err.message);
                }

            } finally {

                if (!controller.signal.aborted) {
                    setLoading(false);
                }

            }

        };

        const debouncedFetch = debounce(fetchUsers, 400);

        debouncedFetch(query);

        return () => {
            debouncedFetch.cancel();
            controller.abort();
        };

    }, [searchTerm]);

   return (
    <div className="container">

        <h1>Debounced User Search</h1>

        <input
            type="text"
            placeholder="Search users by name..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />

        {searchTerm.trim() === "" && <p>Type to search</p>}

        {loading && <p>Loading...</p>}

        {error && <p className="error">{error}</p>}

        {!loading && !error && users.length > 0 && (

            <div className="user-list">

                {users.map((user) => (

                    <div className="user-card" key={user.id}>

                        <h3>{user.firstName} {user.lastName}</h3>

                        <p>{user.email}</p>

                        <p>{user.address.city}</p>

                    </div>

                ))}

            </div>

        )}

        {!loading && !error && searchTerm.trim() !== "" && users.length === 0 && (
            <p>No users found.</p>
        )}

    </div>
);
}

export default App;

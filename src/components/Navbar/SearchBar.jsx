import { useState } from "react";
import { FiSearch, FiMic, FiCpu } from "react-icons/fi";
import "./SearchBar.css";

function SearchBar() {
    const [search, setSearch] = useState("");

    const handleSearch = (e) => {
        setSearch(e.target.value);
    };

    const handleVoiceSearch = () => {
        alert("🎤 Voice Search coming soon!");
    };

    const handleAISearch = () => {
        alert(`🤖 AI is analysing: ${search || "your search"}`);
    };

    const handleSearchClick = () => {
        alert(`Searching for: ${search}`);
    };

    return (
        <div className="search-container">
            <div className="search-box">

                <div className="search-icon">
                    <FiSearch />
                </div>

                <input
                    type="text"
                    className="search-input"
                    placeholder="Search groceries, fruits, vegetables..."
                    value={search}
                    onChange={handleSearch}
                />
                {search && (
                    <button
                        className="clear-btn"
                        onClick={() => setSearch("")}
                    >
                        ×
                    </button>
                )}

                <button
                    className="ai-btn"
                    onClick={handleAISearch}
                    title="AI Search"
                >
                    <FiCpu />
                </button>

                <button
                    className="voice-btn"
                    onClick={handleVoiceSearch}
                    title="Voice Search"
                >
                    <FiMic />
                </button>

                <button
                    className="search-btn"
                    onClick={handleSearchClick}
                >
                    Search
                </button>

            </div>
        </div>
    );
}

export default SearchBar;
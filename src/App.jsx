import { useEffect, useState } from "react";
import "./App.css";
import axios from "axios";

function App() {
  const [dataList, setDataList] = useState([]);
  const [pageChange, setPageChange] = useState(0);
  const [search, setSearch] = useState("");
  const [sortType, setSortType] = useState("");

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/posts")
      .then((result) => setDataList(result.data))
      .catch((error) => console.log("error", error));
  }, []);

  const start = pageChange * 10;
  const end = start + 10;

  const searchData = dataList.filter(item =>
    search !== "" ? item.title.toLowerCase().includes(search.toLowerCase()) : true
  );

  const sortedData = [...searchData].sort((a, b) => {
    if (sortType === "title-asc") return a.title.localeCompare(b.title);
    if (sortType === "title-desc") return b.title.localeCompare(a.title);
    if (sortType === "id-asc") return a.id - b.id;
    if (sortType === "id-desc") return b.id - a.id;
    return 0;
  });

  const formatedData = sortedData.slice(start, end);
  const totalPages = Math.ceil(sortedData.length / 10);

  const handleSearch = (searchTxt) => {
    setSearch(searchTxt.target.value);
    setPageChange(0);
  };

  return (
    <>
      <h2>Search Input Box</h2>
      <input type="text" value={search} onChange={handleSearch} placeholder="Search input box" />

      <h2>Sort Data</h2>
      <select value={sortType} onChange={(e) => setSortType(e.target.value)}>
        <option value="">Sort By</option>
        <option value="title-asc">Title A → Z</option>
        <option value="title-desc">Title Z → A</option>
        <option value="id-asc">ID Low → High</option>
        <option value="id-desc">ID High → Low</option>
      </select>

      <ol start={1 + start}>
        {formatedData.map(item => <li key={item.id}>{item.title}</li>)}
      </ol>

      <h2> Pagination Task </h2>

      <button onClick={() => setPageChange(pageChange - 1)} disabled={pageChange === 0}>
        Previous
      </button>

      {Array.from({ length: totalPages }, (_, i) => (
        <span
          key={i}
          style={{ margin: "0px 8px", cursor: "pointer", fontWeight: pageChange === i ? "bold" : "normal" }}
          onClick={() => setPageChange(i)}
        >
          {i + 1}
        </span>
      ))}

      <button onClick={() => setPageChange(pageChange + 1)} disabled={pageChange === totalPages - 1}>
        Next
      </button>
    </>
  );
}

export default App;

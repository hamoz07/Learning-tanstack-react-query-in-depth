import { useState } from "react";
import { Form } from "react-bootstrap";

const SearchQuery = ({ setSearch }: { setSearch: (q: string) => void }) => {
  const [query, setQuery] = useState("");

  const querySubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSearch(query)
  };

  return (
    <div className="mb-3">
      <h5>Search</h5>
      <Form onSubmit={querySubmit}>
        <Form.Group className="mb-3">
          <Form.Control
            type="text"
            placeholder="Enter query"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
        </Form.Group>
      </Form>
    </div>
  );
};

export default SearchQuery;
import { Row, Col } from "react-bootstrap";
import PostsList from "../components/PostsList";
import GetPostsFilter from "../components/getPostsFilter";
import type { post_statustypes } from "../types/PostsTypes";
import { useState } from "react";
import SearchQuery from "../components/SearchQuery";

const Home = () => {
  const [selectedStatus, setSelectedStatus] = useState<post_statustypes>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  return (
    <Row>
      <Col xs={9}>
       <PostsList selectedStatus={selectedStatus} q={searchQuery} />
      </Col> 
      <Col>
        <SearchQuery setSearch={setSearchQuery} />
        {searchQuery.length == 0 && (
          <GetPostsFilter selectedStatus={selectedStatus} selectStatus={setSelectedStatus} />
        )}
      </Col>
    </Row>
  );
};

export default Home;

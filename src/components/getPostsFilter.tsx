import { Form } from "react-bootstrap";
import type { post_statustypes } from "../types/PostsTypes";

interface GetPostsFilterProps {
    selectedStatus:  post_statustypes;
    selectStatus: (status: post_statustypes) => void;
}

const GetPostsFilter = ({selectedStatus, selectStatus}: GetPostsFilterProps) => {

    const options: post_statustypes[] = ["published", "draft", "block","all"];

    const onStatusChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
        selectStatus(e.target.value as post_statustypes);
    }

    return (
        <>
            <h5>Filter By Status</h5>
            <Form.Select value={selectedStatus} onChange={onStatusChange}>
                {/* create array of status options */}
                {options.map((status: post_statustypes) => (
                    <option key={status} value={status}>{status}</option>
                ))}
            </Form.Select>
        </>
    )
}
export default GetPostsFilter
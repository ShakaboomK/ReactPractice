import { useRef, useState } from "react";
import DataFetcher from "./TopiicsComponent";

function CreateNewTopic() {
    const [topic, setTopic] = useState({});
    const [isLoading, setIsLoading] = useState(true);
    const nameRef = useRef(null);
    const topicRef = useRef(null);
    const createTopic = async () => {
        let data = {
            name: nameRef.current.value,
            topic: topicRef.current.value
        }
        try {
            const response = await fetch("http://localhost:8086/api/topics", {
                method: "POST",
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(data)
            });
            if (!response.ok) {
                throw new Error('Http request encountered an error: ' + response.status);
            }
            const resTopic = await response.json();

            setTopic(resTopic);
        } catch (err) {
            console.log(err.message);
        } finally {
            setIsLoading(false);
        }

    };


    return (
        <div style={{ padding: '20px', border: '1px solid #ccc' }}>
            <h3>Create New Topic</h3>
            <input type="text" ref={nameRef} placeholder="give me the name of the Topic please" />
            <input type="text" ref={topicRef} placeholder="give me the Topic details" />
            <button onClick={createTopic}>Create Topic in H2</button>
            <hr />
            <h4>List of Topics:</h4>
            <DataFetcher props={topic} />
        </div>
    );
}

export default CreateNewTopic;
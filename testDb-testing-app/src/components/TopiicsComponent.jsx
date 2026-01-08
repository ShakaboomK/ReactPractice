import { useEffect, useState } from "react"

const DataFetcher = (props) => {
    const [topics, setTopics] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [error, setError] = useState("");


    const fetchData = async () => {
        try {
            const response = await fetch("http://localhost:8086/api/topics");

            if (!response.ok) {
                throw new Error("Data fetching failed");
            }
            const data = await response.json();//using await here because response.json returns a promise
            console.log(data);
            setTopics(data);

        } catch (err) {
            setError(err.message);
        } finally {

            setIsLoading(false);
        }


    };

    useEffect(() => {
        fetchData();
    }, []);

    if (isLoading) { return <p>Loading........... data is being fetched</p> };
    if (error) { return <p>Error occured: {error}</p> };

    return (
        <div>
            <ol>
                {topics.map((item) => (
                    <li key={item.id} >Name of Topic: {item.name}, Topic: {item.topic}</li>
                ))}
            </ol>
            <button onClick={() => {
                const t = topics.slice(0, -1);
                setTopics(t);
            }}>Remove A Topic</button>
        </div>

    );


}

export default DataFetcher;



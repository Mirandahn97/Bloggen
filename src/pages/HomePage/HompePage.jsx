import { useEffect, useState } from "react"

export function HomePage() {

    const [data, setData] = useState()

    const query = {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
            query: `
{
  bloggens(where: {}, stage: PUBLISHED) {
    overskrift
    richText {
      html
    }
    billeder {
      url
    }
  }
}`,
        }),
    };

    async function fetchData() {
        const response = await fetch(import.meta.env.VITE_HYGRAPH_ENDPOINT, query);
        const data = await response.json();
        setData(data.data)
    }



    useEffect(() => {

        fetchData()
    }, [])


    console.log(data && data)

    return (
        <>
        </>
    )
}
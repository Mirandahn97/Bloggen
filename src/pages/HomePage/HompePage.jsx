import { useEffect, useState } from "react"
import { Blog } from "../../components/Blog/Blog";

export function HomePage() {

  const [data, setData] = useState()

//query til at få data ud fra CMS 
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


  console.log(data && data.bloggens)

  return (
    <>
      {data && data.bloggens.map((item) => {
        
        return (
          <>
            <Blog
              header={item.overskrift}
              text={item.richText.html}
              imgURL={item.billeder.url}
            />

          </>
        )
      })}
    </>
  )
}
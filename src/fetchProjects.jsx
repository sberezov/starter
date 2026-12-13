import React from "react";
import { useState, useEffect } from "react";
import { createClient } from "contentful";

const client = createClient({
  space: "zubuy1u7jaww",
  environment: "master", // defaults to 'master' if not set
  accessToken: import.meta.env.VITE_API_KEY,
});

// export function useFetchProjects() {

export const useFetchProjects = () => {
  const [loading, setLoading] = useState(true);
  const [projects, setProjects] = useState([]);

  const getData = async () => {
    try {
      const response = await client.getEntries({ content_type: "projects" });
      console.log(response);

      const projects = response.items.map((item) => {
        const { title, url, image } = item.fields;
        const id = item.sys.id;
        const img = image?.fields?.file?.url;
        return {
          title,
          url,
          id,
          img,
        };
      });
      console.log(projects);
      setProjects(projects);
      setLoading(false);
    } catch (error) {
      console.log(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    getData();
  }, []);

  return { loading, projects };
};

// client
//   .getEntries({ content_type: "projects" })
//   .then((response) => console.log(response.items))
//   .catch(console.error);

// function FetchProjects() {
//   return <div></div>;
// }

//export default FetchProjects;

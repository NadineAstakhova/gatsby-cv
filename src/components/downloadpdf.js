import React from "react"
import { useStaticQuery, graphql } from "gatsby"

const Download = () => {
    const data = useStaticQuery(graphql`
    query MyQuery {
      file(relativePath: {eq: "CV_Nadiia_Astakhova.pdf"}) {
        publicURL
        name
      }
    }
  `)
  // With --prefix-paths Gatsby already adds the /gatsby-cv prefix to publicURL;
  // in `gatsby develop` it does not. Add it only when it is missing.
  const prefix = "/gatsby-cv";
  const url = data.file.publicURL;
  const link = url.startsWith(prefix + "/") ? url : prefix + url;
    return <a className="btn btn-primary btn-xl" href={link} target="_blank">Download My CV</a>
}

export default Download

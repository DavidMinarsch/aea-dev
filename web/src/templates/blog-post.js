import { Box, Heading } from "@chakra-ui/react"
import { graphql } from "gatsby"
import { GatsbyImage, getImage, getSrc } from "gatsby-plugin-image"
import React from "react"
import SEO from "../components/seo"

const BlogPost = ({ data, children, pageContext }) => {
  const { frontmatter } = data.mdx
  const image = getImage(frontmatter.image)
  const imageSrc = getSrc(frontmatter.image)
  return (
    <>
      <SEO
        title={frontmatter.title}
        description={frontmatter.excerpt}
        image={image ? { src: imageSrc, width: image.width, height: image.height } : null}
        pathname={pageContext?.slug}
      />
      {image && (
        <Box mb={6}>
          <GatsbyImage image={image} alt={frontmatter.title} />
        </Box>
      )}
      <Box maxW="52ch" mx="auto" my={12} px={6}>
        <Heading size="2xl" mb={6}>
          {frontmatter.title}
        </Heading>
        <Heading size="md" mb={6}>
          {frontmatter.author} · {frontmatter.date}
        </Heading>
        {children}
      </Box>
    </>
  )
}

export default BlogPost

export const query = graphql`
  query PostById($id: String!) {
    mdx(id: { eq: $id }) {
      frontmatter {
        title
        author
        excerpt
        slug
        image {
          childImageSharp {
            gatsbyImageData(layout: CONSTRAINED, width: 1500, placeholder: BLURRED)
          }
        }
        date(formatString: "Do MMMM YYYY")
      }
    }
  }
`

import { GatsbyImage, getImage } from 'gatsby-plugin-image'
import React from 'react';
import { SimpleGrid, Box, Heading, Text, Button } from '@chakra-ui/react'
import { graphql, Link, useStaticQuery } from 'gatsby';

const BlogPosts = () => {
  const data = useStaticQuery(graphql`
    query BlogPostsQuery {
      allMdx(
        limit: 3
        sort: { frontmatter: { date: ASC } }
        filter: { frontmatter: { published: { eq: true } } }
      ) {
        nodes {
          id
          fields {
            slug
          }
          frontmatter {
            title
            author
            excerpt
            image {
              childImageSharp {
                gatsbyImageData(layout: CONSTRAINED, width: 400, placeholder: BLURRED)
              }
            }
            date(formatString: "Do MMMM YYYY")
          }
        }
      }
    }
  `)

  return (<SimpleGrid mb={12} columns={{ base: 1, sm: 2, md: 3 }} spacing={10} maxW={1200} mx="auto" px={6}>
    {
      data.allMdx.nodes.map(
        node => {
          const image = getImage(node?.frontmatter?.image)
          return (
            <Box key={node.id}>
              <Link to={node.fields.slug}>
                <Box mb={3}>
                  {image && <GatsbyImage image={image} alt={node?.frontmatter.title} />}
                </Box>
              </Link>
              <Box>
                <Heading size="lg" mb={3}>{node.frontmatter.title}</Heading>
                <Heading size="md" mb={3}>{node.frontmatter.author}</Heading>
                <Text mb={6}>{node.frontmatter.excerpt}</Text>
                <Button colorScheme="pink" as={Link} to={node.fields.slug}>Read Post</Button>
              </Box>
            </Box>
          )
        }
      )
    }
  </SimpleGrid>);
}

export default BlogPosts;

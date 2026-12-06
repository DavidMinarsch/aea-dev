import { Box, Heading, Text, Button, SimpleGrid } from '@chakra-ui/react';
import { graphql, Link } from 'gatsby';
import React from 'react';
import { GatsbyImage, getImage } from 'gatsby-plugin-image'
import SEO from '../components/seo';

const Blog = ({ data }) => {
  return (
    <>
      <SEO title="Blog" />
      <Box px={6} py={28} maxW={1200} mx="auto">
        <Heading size="4xl" mb={12}>Blog</Heading>
        {
          data.allMdx.nodes.map(
            node => {
              const link = node?.fields?.slug
              const image = getImage(node?.frontmatter?.image)

              return (
                <SimpleGrid key={node.id} columns={{ base: 1, lg: 2 }} spacing={12} alignItems="center">
                  <Box>
                    <Link to={link}><Heading mb={6}>{node?.frontmatter.title}</Heading></Link>
                    <Heading size="md" mb={6}>{node?.frontmatter.author} · {node?.frontmatter.date}</Heading>
                    <Text mb={6}>{node?.frontmatter.excerpt}</Text>
                    <Button colorScheme="pink" as={Link} to={link}>Read now</Button>
                  </Box>
                  <Link to={link}>
                    <Box minH={400}>
                      {image && <GatsbyImage image={image} alt={node?.frontmatter.title} />}
                    </Box>
                  </Link>
                </SimpleGrid>
              )
            }
          )
        }
      </Box>
    </>);
}

export const query = graphql`
  query BlogQuery {
    allMdx(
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
              gatsbyImageData(layout: CONSTRAINED, width: 600, placeholder: BLURRED)
            }
          }
          date(formatString: "Do MMMM YYYY")
        }
      }
    }
  }
`

export default Blog;

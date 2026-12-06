import React from "react"

/**
 * Renders a Twitter/X embed blockquote. `gatsby-plugin-twitter` loads the
 * widgets.js script which upgrades any `.twitter-tweet` blockquote that
 * contains a status permalink into the full rendered tweet.
 *
 * Using a component (instead of raw HTML in MDX) keeps the post valid MDX v3,
 * where embedded markup is parsed as JSX.
 */
export const Tweet = ({ url }) => (
  <blockquote className="twitter-tweet">
    <a href={url}>{url}</a>
  </blockquote>
)

export default Tweet

import TypographyStyles from "@styles/Typography.module.css";

/*
 * The react-markdown package is used to render the blog post excerpt markdown field.
 * https://www.npmjs.com/package/react-markdown
 *
 * This function is used to render markdown fields consistently across
 * the application, applying appropriate typography styles and markup.
 *
 * Keys are HTML tag names (react-markdown v6+).
 *
 */

export default function ReactMarkdownRenderers() {
  const heading = ({ children }) => (
    <h3 className={TypographyStyles.heading__h3}>{children}</h3>
  );

  return {
    h1: heading,
    h2: heading,
    h3: heading,
    h4: heading,
    h5: heading,
    h6: heading,
    strong: ({ children }) => (
      <span className={TypographyStyles.bodyCopy__bold}>{children}</span>
    ),
    p: ({ children }) => (
      <p className={TypographyStyles.bodyCopy}>{children}</p>
    ),
    a: ({ children, href }) => (
      <a
        href={href}
        target="_blank"
        rel="nofollow noreferrer"
        className={TypographyStyles.inlineLink}
      >
        {children}
      </a>
    ),
  };
}

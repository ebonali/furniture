const API_URL = process.env.NEXT_PUBLIC_WORDPRESS_API_URL;

export async function fetchAPI(query: string, { variables }: { variables?: any } = {}) {
  if (!API_URL) {
    throw new Error('NEXT_PUBLIC_WORDPRESS_API_URL is not defined');
  }

  const res = await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ query, variables }),
  });

  const json = await res.json();
  if (json.errors) {
    console.error(json.errors);
    throw new Error('Failed to fetch WordPress API');
  }
  return json.data;
}

export async function getPosts() {
  const data = await fetchAPI(`
    query AllPosts {
      posts(first: 10) {
        nodes {
          title
          excerpt
          slug
          date
          featuredImage {
            node {
              sourceUrl
            }
          }
        }
      }
    }
  `);

  return data?.posts?.nodes;
}

export async function getPageBySlug(slug: string) {
  const data = await fetchAPI(`
    query GetPage($id: ID!, $idType: PageIdType!) {
      page(id: $id, idType: $idType) {
        title
        content
        featuredImage {
          node {
            sourceUrl
          }
        }
      }
    }
  `, {
    variables: {
      id: slug,
      idType: "URI"
    }
  });

  return data?.page;
}

export async function getProducts() {
  const data = await fetchAPI(`
    query GetProducts {
      products(first: 20) {
        nodes {
          databaseId
          name
          slug
          image {
            sourceUrl
          }
          ... on SimpleProduct {
            price
            regularPrice
          }
          ... on VariableProduct {
            price
            regularPrice
          }
        }
      }
    }
  `);

  return data?.products?.nodes;
}

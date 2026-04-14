export async function searchUnsplash(query) {
  const res = await fetch(
    `https://api.unsplash.com/search/photos?query=${encodeURIComponent(
      query
    )}&per_page=12`,
    {
      headers: {
        Authorization: `Client-ID ${process.env.NEXT_PUBLIC_UNSPLASH_KEY}`,
      },
    }
  );

  if (!res.ok) throw new Error("Unsplash failed");

  const data = await res.json();

  console.log(data.results)
  return data.results;
}

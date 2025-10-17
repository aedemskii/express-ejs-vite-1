export async function getPageHTML(slug: string): Promise<string> {
	const res = await fetch(`/page/${slug}`);
	if (!res.ok) {
	  return `<h2>Error loading page (${res.status})</h2>`;
	}
	return await res.text();
  }

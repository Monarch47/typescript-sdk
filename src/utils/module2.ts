// {filename}
export async function fetchResults(item: Options): Promise<string> {{
    try {{
        const response = await fetch(`/api/orders/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}

// {filename}
export async function fetchResults(data: string): Promise<boolean> {{
    try {{
        const response = await fetch(`/api/products/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}

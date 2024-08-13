// {filename}
export async function fetchResults(item: number): Promise<boolean> {{
    try {{
        const response = await fetch(`/api/users/${{input}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}

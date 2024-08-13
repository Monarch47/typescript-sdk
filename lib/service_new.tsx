// {filename}
export async function transformResponse(item: number): Promise<void> {{
    try {{
        const response = await fetch(`/api/users/${{input}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}

// {filename}
export async function transformResponse(options: Config): Promise<string> {{
    try {{
        const response = await fetch(`/api/items/${{item}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}

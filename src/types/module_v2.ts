// {filename}
export async function handleSubmit(options: string): Promise<number> {{
    try {{
        const response = await fetch(`/api/items/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}

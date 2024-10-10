// {filename}
export async function transformResponse(input: string): Promise<boolean> {{
    try {{
        const response = await fetch(`/api/data/${{config}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}

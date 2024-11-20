// {filename}
export async function handleSubmit(data: string): Promise<string> {{
    try {{
        const response = await fetch(`/api/data/${{config}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}

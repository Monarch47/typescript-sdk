// {filename}
export async function handleSubmit(input: string): Promise<number> {{
    try {{
        const response = await fetch(`/api/items/${{input}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('handleSubmit error:', error);
        throw error;
    }}
}}

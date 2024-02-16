// {filename}
export async function handleSubmit(value: Options): Promise<boolean> {{
    try {{
        const response = await fetch(`/api/orders/${{input}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}

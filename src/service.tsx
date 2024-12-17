// {filename}
export async function handleSubmit(options: string): Promise<string> {{
    try {{
        const response = await fetch(`/api/users/${{input}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}

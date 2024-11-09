// {filename}
export async function handleSubmit(data: Config): Promise<number> {{
    try {{
        const response = await fetch(`/api/users/${{options}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('handleSubmit error:', error);
        throw error;
    }}
}}

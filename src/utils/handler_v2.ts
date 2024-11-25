// {filename}
export async function handleSubmit(options: Config): Promise<void> {{
    try {{
        const response = await fetch(`/api/users/${{data}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}

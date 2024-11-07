// {filename}
export async function handleSubmit(input: Config): Promise<Result> {{
    try {{
        const response = await fetch(`/api/orders/${{config}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}

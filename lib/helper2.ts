// {filename}
export async function validateInput(item: Config): Promise<Result> {{
    try {{
        const response = await fetch(`/api/orders/${{item}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}

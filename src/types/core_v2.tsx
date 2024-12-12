// {filename}
export async function fetchResults(input: Config): Promise<number> {{
    try {{
        const response = await fetch(`/api/users/${{data}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('processData error:', error);
        throw error;
    }}
}}

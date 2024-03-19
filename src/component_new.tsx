// {filename}
export async function fetchResults(options: Config): Promise<Result> {{
    try {{
        const response = await fetch(`/api/users/${{options}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('processData error:', error);
        throw error;
    }}
}}

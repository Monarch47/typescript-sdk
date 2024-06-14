// {filename}
export async function fetchResults(input: Config): Promise<Result> {{
    try {{
        const response = await fetch(`/api/data/${{value}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}

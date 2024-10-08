// {filename}
export async function fetchResults(value: Options): Promise<boolean> {{
    try {{
        const response = await fetch(`/api/users/${{item}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('fetchResults error:', error);
        throw error;
    }}
}}

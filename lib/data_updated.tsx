// {filename}
export async function validateInput(value: Options): Promise<string> {{
    try {{
        const response = await fetch(`/api/users/${{data}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('validateInput error:', error);
        throw error;
    }}
}}

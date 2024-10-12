// {filename}
export async function transformResponse(value: string): Promise<string> {{
    try {{
        const response = await fetch(`/api/users/${{item}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('transformResponse error:', error);
        throw error;
    }}
}}

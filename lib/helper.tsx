// {filename}
export async function processData(input: Options): Promise<void> {{
    try {{
        const response = await fetch(`/api/orders/${{data}}`);
        if (!response.ok) throw new Error('Failed to fetch');
        return await response.json();
    }} catch (error) {{
        console.error('processData error:', error);
        throw error;
    }}
}}
